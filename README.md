# 重装机兵 · 归潮

**《重装机兵》非官方 3D 同人重制版**　｜　废土冒险 RPG　｜　战车改装与回合制战斗

[![沿海荒野的巨炮桥，三辆战车在桥头集结](docs/screenshots/bridge.jpg)](docs/screenshots/bridge.jpg)

*巨炮桥前，三车集结。下方画面均截自第 26 版「灯火」实机，点击图片可查看原图。*

拉多镇的修车厂刚刚开门。老爹还在车间里忙，你已经听说，镇南的旧车库里藏着一辆战车。

你从这里踏上赏金猎人之路。在废土上找到第一辆战车「蚊式」，结识伙伴，组建自己的车队。去矿洞追查通缉犯，去废弃工厂找零件，或是把抛锚的战车拖回镇里。领了赏金，下一趟出发前，你会换上一门更重的主炮，还是给装甲多留一点载重？

> **仅供学习参考、研究与技术交流，禁止商业使用。** 本项目与原作权利方无官方关联。本次发布的游戏及源码等自有内容适用[非商业使用许可](LICENSE)。第三方作品和历史版本的许可范围见下文。

[玩家指南](docs/controls.md) · [双人齐射示例](examples/index.html) · [构建指南](docs/build.md) · [更新日志](CHANGELOG.md) · [验证记录](docs/verification.md)

## 从第一辆战车到三车小队

### 每款战车都有自己的 3D 模型

蚊式、02 号吉普、救护车、04 装甲车、05 野战坦克、M1、红狼号和 08 重型坦克都按车型分别建模。把吉普和重型坦克停在一起，能一眼看出车身比例、轮胎与履带的差别。在整备界面里，还能看到炮塔、负重轮和车载武器的安装位置。

| 蚊式 | 02 号吉普 | 救护车 | 04 装甲车 |
| :---: | :---: | :---: | :---: |
| [![蚊式的 3D 整备预览](docs/screenshots/mosquito.jpg)](docs/screenshots/mosquito.jpg) | [![02 号吉普的 3D 整备预览](docs/screenshots/jeep.jpg)](docs/screenshots/jeep.jpg) | [![救护车的 3D 整备预览](docs/screenshots/medical.jpg)](docs/screenshots/medical.jpg) | [![04 装甲车的 3D 整备预览](docs/screenshots/carrier.jpg)](docs/screenshots/carrier.jpg) |
| **05 野战坦克** | **M1** | **红狼号** | **08 重型坦克** |
| [![05 野战坦克的 3D 整备预览](docs/screenshots/ranger.jpg)](docs/screenshots/ranger.jpg) | [![M1的 3D 整备预览](docs/screenshots/m1.jpg)](docs/screenshots/m1.jpg) | [![红狼号的 3D 整备预览](docs/screenshots/red.jpg)](docs/screenshots/red.jpg) | [![08 重型坦克的 3D 整备预览](docs/screenshots/heavy.jpg)](docs/screenshots/heavy.jpg) |

*八张特写取自整备界面的模型窗口，使用同一观察角度。游戏会自动调整取景，各车的长、宽、高标在右上角。*

### 在车库里试装和编队

试装主炮、副炮和 S-E（特殊武器），可以旋转模型查看挂载效果，再对照载重和装甲上限决定是否换装。回到底盘工坊，还可以给爱车起名、换涂装，在扩容弹仓、增加齐射位、加装复合甲和轻量化之间选一项改造。

| 红狼号的武器和装甲 | 蚊式试装主炮前后的属性变化 |
| :---: | :---: |
| [![红狼号的武器和装甲](docs/screenshots/hangar.jpg)](docs/screenshots/hangar.jpg) | [![蚊式试装主炮前后的属性变化](docs/screenshots/fit.jpg)](docs/screenshots/fit.jpg) |

<details>
<summary>查看队员换车和单兵武器试装</summary>

| 编队时预览驾驶员换位 | 单兵装备与武器比较 |
| :---: | :---: |
| [![编队时预览驾驶员换位](docs/screenshots/crew.jpg)](docs/screenshots/crew.jpg) | [![单兵装备与武器比较](docs/screenshots/person.jpg)](docs/screenshots/person.jpg) |

</details>

**找到一辆车，未必就能把它开走。** 比如 05 号野战坦克缺了发动机和控制器。你可以在附近搜寻零件，就地装好，也可以先用另一辆战车把它拖回车库。

### 开车跑荒野，下车探遗迹

沿着 **15 章主线**，你会从拉多镇一路走过海岸、雪地和裂谷，深入地下遗迹。公路上，三辆战车会沿领车的轨迹前进和倒车。遇到狭窄的井口，就把车停在外面，换上单兵装备徒步深入。返回地面时，地图上留着每辆车的编号和位置。

| 拉多镇的修车厂与出镇道路 | 沿海荒野地图与编号车位 |
| :---: | :---: |
| [![拉多镇的修车厂与出镇道路](docs/screenshots/town.jpg)](docs/screenshots/town.jpg) | [![沿海荒野地图与编号车位](docs/screenshots/map.jpg)](docs/screenshots/map.jpg) |

入夜后，循着招牌和门灯找修车厂。矿洞里，没开过的箱子泛着冷光。到了废弃地铁，有些路要靠主炮轰开裂壁才能继续前进。

<details>
<summary>展开探索图集 · 拉多镇、矿洞、工厂与山路</summary>

| 拉多镇地图 | 入夜后的拉多镇 |
| :---: | :---: |
| [![拉多镇地图](docs/screenshots/local-map.jpg)](docs/screenshots/local-map.jpg) | [![入夜后的拉多镇](docs/screenshots/night.jpg)](docs/screenshots/night.jpg) |

| 矿洞里的宝箱 | 战车工厂的传送带 |
| :---: | :---: |
| [![矿洞里的宝箱](docs/screenshots/mine.jpg)](docs/screenshots/mine.jpg) | [![战车工厂的传送带](docs/screenshots/factory.jpg)](docs/screenshots/factory.jpg) |

| 山路上的车队 | 驶入巨炮射界，避开落点 |
| :---: | :---: |
| [![山路上的车队](docs/screenshots/exit.jpg)](docs/screenshots/exit.jpg) | [![驶入巨炮射界，避开落点](docs/screenshots/dodge.jpg)](docs/screenshots/dodge.jpg) |

</details>

### 接下通缉令，带上巡路犬

猎人办事处有 **14 个悬赏目标**。通缉令上有目标画像、赏金和大致出没区域。矿工听到的四重脚步声、商队夜里看见的车灯，都可能替你指路。击破目标后，记得回办事处领钱。

拉多镇修车厂外还有一条叼着扳手的黑背犬「炭球」。带它同行，徒步时它会嗅探附近的埋藏物，战斗中也会帮忙追咬敌人。打开猎人电台，可以翻看通缉剪报、查阅荒野图鉴，或导出一张自己的车队战报。

### 从桥头的第一发落弹，到回合里的最后一发主炮

驶入巨炮桥的射界后，你仍能驾驶战车避开落点，选择冲过去接敌或撤回安全地带。进入回合制战斗后，看清炮口锁定了谁、主炮还有几轮开火，再决定抢先打断蓄力，还是集中火力拆掉侧舱。战后重返桥面，倒伏的巨炮仍在那里，可以下车调查。

| 选择齐射目标，核对弹药消耗 | 命中巨炮与两侧炮舱 |
| :---: | :---: |
| [![选择齐射目标，核对弹药消耗](docs/screenshots/aim.jpg)](docs/screenshots/aim.jpg) | [![命中巨炮与两侧炮舱](docs/screenshots/salvo.jpg)](docs/screenshots/salvo.jpg) |

队员可以分车出击，也可以同乘。**同一辆车上的两个人共用一个弹仓。** 驾驶员先下达齐射指令，同乘者能用的弹药就会减少。部件受损也会改变计划，主炮大破会停用，发动机损坏到无法行驶时，就得考虑战地抢修或牵引救援。

<details>
<summary>查看徒步作战画面</summary>

[![小队下车后在室内作战](docs/screenshots/foot.jpg)](docs/screenshots/foot.jpg)

</details>

*部分截图使用测试队伍展示车型和战斗状态，装备、弹药与队员配置因存档而异。*

## 下载后可以体验什么

| 你想做什么 | 从哪里开始 |
| --- | --- |
| 试一回双人齐射 | 下载并解压仓库，用浏览器打开 `examples/index.html`。无需安装工具或另备游戏素材。 |
| 体验完整 3D 冒险 | 本仓库未附完整发行包、ROM、原作数据包或完整视听资源。需另备有权使用的兼容资源，按[构建指南](docs/build.md)生成离线版。 |
| 已有本地完整目录 | 保留 `data` 文件夹，用桌面 Chrome 打开 `重装机兵·归潮.html`。操作、存档和旧版进度迁移见[玩家指南](docs/controls.md)。 |

**训练台小挑战**　只有 2 发主炮、3 发 S-E，两人怎样都能开火？先让驾驶员选择「齐射」，同乘者再选「S-E」，看看为什么余弹不足。改选「主炮」，两道指令就都能执行。连续撤回两次，看看弹仓如何恢复。

## 从源码学习游戏实现

| 想了解的问题 | 源码入口 |
| --- | --- |
| 如何区分车型比例，把炮塔、履带和武器装到车体上？ | [车型尺寸](src/scale9.js) · [整车建模](src/steel12.js) · [武器与材质](src/forge11.js) |
| 如何让车队沿行驶轨迹折返，并记住下车地点？ | [车队与牵引](src/convoy.js) · [场景与车位](src/scenery26.js) |
| 如何把通缉令、猎人电台和探索事件串起来？ | [猎人办事处](src/office24.js) · [电台与战犬](src/expedition25.js) · [探索与寻车](src/discovery16.js) |
| 两人同乘时，怎样避免同一发炮弹被使用两次？ | [座位分配](src/fleet25.js) · [弹药预留](src/battle25.js) · [指令测试](tests/commands.cjs) |
| 怎样保存停车位置和战斗进度，并校验导入的存档？ | [保存与恢复](src/save21.js) · [存档校验](src/archive25.js) |

通用规则来自 [Shanhai-Engine v1.0.0](https://github.com/534505892hero/Shanhai-Engine/tree/v1.0.0)。游戏专用的剧情、战车、敌人行为、界面与 3D 表现由本仓库维护。[构建清单](build.json)列出了模块加载顺序。

当前参考版本为第 26 版「灯火」。查看[本版更新](CHANGELOG.md)和[测试条件与已知限制](docs/verification.md)。

## 使用许可与致谢

- 本次发布中项目方有权授权的游戏、源码、文档、示例和工具仅供非商业学习、研究与技术交流。禁止售卖、付费分发、商业运营或用于商业产品。详见 [LICENSE](LICENSE)。
- 原作名称、角色、美术、音视频和数据等权利归各自权利人。本项目不授予这些内容的使用权。[山海规则库](notices/SHANHAI-LICENSE.txt)、[Three.js](notices/THREE-LICENSE.txt) 和 [meshoptimizer](notices/MESHOPT-LICENSE.txt) 各自适用原许可。
- 历史标签 [v26.0.0](https://github.com/534505892hero/Metal-Max-Return-Tide/blob/v26.0.0/LICENSE) 中已按 MIT 发布的内容保留原许可。本次调整不撤回此前授予的权利。
- 原工程曾参考 [MetalMaxRe](https://github.com/AFoolLove/MetalMaxRe) 的地址表。相关提取工具和原始数据未随仓库分发。
