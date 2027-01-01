# 离线构建与资源接口

本仓库提供《重装机兵 · 归潮》非官方 3D 重制版的游戏源码、界面和构建工具。项目自有内容仅供学习、研究和技术交流，禁止商业使用。请先阅读 [使用许可](../LICENSE) 和 [游戏介绍](../README.md)。

## 首次获取源码

Node.js 18+ 和 Python 3.9+，均只需标准库。两个仓库放在同一父目录。使用 ZIP 时请将底座文件夹改名为 Shanhai-Engine，或传入 `--engine`。

```sh
git clone --branch v1.0.0 https://github.com/534505892hero/Shanhai-Engine.git
git clone https://github.com/534505892hero/Metal-Max-Return-Tide.git
cd Metal-Max-Return-Tide
node ../Shanhai-Engine/test.cjs
node tests/commands.cjs
python3 build.py --check
```

## 依赖与目录

使用 Python 3.9+ 和 Node.js 18+。第 26 版对应山海规则库 v1.0.0，参考提交 `5657c06dfaff6798e787c140f0e50864fb44a4d1`。构建器默认读取相邻目录的 package.json 和 engine 目录。检查版本字符串，不自动下载依赖。

```text
workspace/
├── Shanhai-Engine/
│   ├── package.json
│   └── engine/
├── Metal-Max-Return-Tide/
│   ├── LICENSE
│   ├── docs/
│   ├── notices/
│   ├── build.py
│   ├── build.json
│   ├── resources.json
│   ├── src/
│   ├── examples/
│   ├── web/
│   └── tests/
└── local-resources/          本机单独保管
```

在游戏仓库根目录执行以下任一种操作。指定的输出目录必须尚未存在，以避免覆盖已有游戏。

### 只验证公开源码

```sh
node tests/commands.cjs
python3 build.py --check --engine ../Shanhai-Engine
```

第一条调用真实费用与指令预留函数。第二条按顺序拼接源码，跳过外部数据声明，再让 Node 检查语法。此时不生成发行包，不会启动三维游戏。无需资源可直接打开 [双人训练台](../examples/index.html)。

### 已有匹配的第 26 版资源

```sh
python3 build.py --edition ../edition26 --out dist
```

此模式接受项目第 26 版「灯火」参考发行目录。工具验证 data/game.js 的 SHA-256 和六段数据声明的各自摘要，再从中读取这些声明。所有可执行游戏逻辑按本仓库与底座源码重新组装。其余 66 个本地文件根据 [资源清单](../resources.json) 逐一核对。其他版本或改过的发行包不会被当作相同输入处理。

### 自备兼容资源

```sh
python3 build.py --resources ../local-resources --out dist-custom
```

此模式无需预先持有第 26 版的 game.js。请在自己的资源目录提供以下两组文件，只使用可信且有权使用的资源。数据脚本将在打开游戏时于浏览器中执行。

| 目录 | 文件 | 约定 |
| --- | --- | --- |
| tables | indoors.js、caves.js、fixtures.js | 按区域 ID 索引的室内空间、洞穴和家具占地声明，分别提供 ROOMS、CAVES、FURNITURE |
| tables | rules5.js、atlas6.js | 地区遭遇表 dungeonTable、northRates 和设施点位 atlas6 |
| tables | shadow13.js | 向已加载的 baked12 补充阴影数据 |
| data | assets.js | 模型、纹理、角色、地图、规则、物品、区域、章节和事件等全局绑定，包含 MODELS、TEX、HERO、MAP、R、CREW、DB、REG、BOOK、EVENTS、WOLF_BODY、HORIZON9、COAST10 |
| data | 其余清单文件 | 包括三维运行库、区域图像、房间分片、图标、录音、影片和样式引用的图片。保持文件名、脚本接口和资源键一致 |

自备模式检查文件存在和合并脚本语法，不要求摘要与参考版一致。素材适配需要同步调整键、尺寸、加载器与许可声明。随意更换一张图片或提供空脚本无法保证完整游戏运行。自有地图也要同步调整 [archive25.js](../src/archive25.js) 中的坐标边界。

## 源码组织

1. [build.json](../build.json) 中 scripts 的顺序决定了经典脚本的全局可见性。engine 引用底座，source 引用游戏源码，asset 只引用外部数据声明。
2. extensions 在初始化之前按场景、车队、战斗、界面的顺序接入。旧文件名中的数字是模块演进记录。
3. [web/index.html](../web/index.html) 是完整构建的模板。输出后同级 data 目录包含脚本、样式与资源。打开输出目录中的「重装机兵·归潮.html」开始游戏。同目录的「游戏说明.md」包含玩法、操作和存档迁移方法，LICENSE 为项目使用许可，data 目录中保留依赖库的许可声明。
4. 调整通用算法时先在底座新增用例。修改画面或命令提示时，确保不会改变伤害判定、弹药结算、随机数或存档键。
5. 请将资源与个人存档放在仓库之外。默认 dist 目录已忽略。使用自定义输出路径时，在提交前核查 git status。
