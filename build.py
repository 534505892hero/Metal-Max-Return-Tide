"""Assemble the offline edition from source and a separately held local resource set."""
from pathlib import Path
import argparse
import hashlib
import json
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent
PLAN = json.loads((ROOT / 'build.json').read_text(encoding='utf8'))
DATA = json.loads((ROOT / 'resources.json').read_text(encoding='utf8'))


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def verified(blob, digest, name):
    require(hashlib.sha256(blob).hexdigest() == digest, f'资源版本不匹配: {name}')
    return blob


def read(path):
    require(path.is_file(), f'缺少文件: {path}')
    return path.read_bytes()


def assemble(engine, assets):
    package = json.loads(read(engine / 'package.json'))
    require('v' + package['version'] == PLAN['engine'], '需要 Shanhai-Engine ' + PLAN['engine'])
    chunks = []
    for row in PLAN['scripts']:
        if 'engine' in row:
            data = read(engine / row['engine'])
        elif 'source' in row:
            data = read(ROOT / row['source'])
        else:
            # These entries are data declarations. Do not reuse executable code from a release.
            data = assets.get(row['asset'], b'')
        chunks.append(b'\n;' + data)
    base = b''.join(chunks)
    anchor = b'init().catch(e=>'
    require(base.count(anchor) == 1, '启动入口不唯一')
    def modules(ext):
        return [read(ROOT / 'src' / (name + ext)) for name in PLAN['extensions']]
    patches = b''.join(b';' + p + b'\n' for p in modules('.js'))
    script = base.replace(anchor, patches + b';' + anchor)
    style = b'\n'.join([read(ROOT / 'web/base.css'), *modules('.css')])
    subprocess.run(['node', '--check', '-'], input=script, check=True)
    return script, style


def local_inputs(directory):
    data = directory / 'data'
    original = verified(read(data / 'game.js'), DATA['game_sha256'], 'game.js')
    parts = {}
    for entry in PLAN['scripts']:
        if 'asset' in entry:
            start = entry['offset']
            part = original[start:start + entry['size']]
            parts[entry['asset']] = verified(part, entry['sha256'], entry['asset'])
    return parts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--engine', type=Path, default=ROOT.parent / 'Shanhai-Engine')
    parser.add_argument('--out', type=Path, default=ROOT / 'dist')
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--check', action='store_true', help='Check code without private data')
    mode.add_argument('--edition', type=Path, help='Local reference edition 26 with data/')
    mode.add_argument('--resources', type=Path, help='Custom resource directory, see docs/build.md')
    args = parser.parse_args()
    if args.check:
        assemble(args.engine, {})
        print('PASS 规则依赖、脚本拼装与语法。未载入游戏资源。')
        return
    dest = args.out.resolve()
    require(not dest.exists(), f'请指定新的输出目录，已有目录不覆盖: {dest}')
    if args.edition:
        source = args.edition / 'data'
        parts = local_inputs(args.edition)
    else:
        source = args.resources / 'data'
        parts = {r['asset']: read(args.resources / 'tables' / r['asset'])
                 for r in PLAN['scripts'] if 'asset' in r}
    script, style = assemble(args.engine, parts)
    dest.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=dest.parent) as tmp:
        out = Path(tmp) / 'game'
        data = out / 'data'
        data.mkdir(parents=True)
        for row in DATA['files']:
            name = row['path']
            blob = read(source / name)
            if args.edition:
                verified(blob, row['sha256'], name)
            target = data / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(blob)
        for notice in (ROOT / 'notices').glob('*.txt'):
            shutil.copyfile(notice, data / notice.name)
        (data / 'game.js').write_bytes(script)
        (data / 'style.css').write_bytes(style)
        shutil.copyfile(ROOT / 'web/index.html', out / '重装机兵·归潮.html')
        shutil.copyfile(ROOT / 'web/start.command', out / '启动归潮.command')
        (out / '启动归潮.command').chmod(0o755)
        shutil.copyfile(ROOT / 'docs/controls.md', out / '游戏说明.md')
        shutil.copyfile(ROOT / 'LICENSE', out / 'LICENSE')
        out.rename(dest)
    print('输出', dest / '重装机兵·归潮.html')
    print('game.js SHA-256', hashlib.sha256(script).hexdigest())


if __name__ == '__main__':
    main()
