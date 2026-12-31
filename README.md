# 医院室内导航与科室查询 · BRTMap

患者可以按科室找到诊区，确认楼层，再从医院入口或其他地点规划就诊路线。

**[体验医院导诊](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html)** · **[微信咨询医院导诊接入](#联系方式)** · [接入说明](#setup) · [English](README.en.md)

> **试一试**　打开科室查询，搜索「儿科中心」，将 F1 诊区设为终点，再选起点查看路线。

| 科室目录 | 扫码体验手机端 |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/hospital-indoor-navigation/docs/demos/hospital-directory.jpg" alt="医院导诊" width="142"></a> | <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/qr/hospital-indoor-navigation-brtmap.png" alt="医院导诊体验二维码" width="144"></a> |

**智石科技 · 部分合作品牌** · [查看更多合作品牌](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-45.png" width="110" alt="兰州大学第一医院"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-46.png" width="110" alt="湖南省肿瘤医院"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-44.png" width="110" alt="绵阳市中心医院"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/jinan-hospital.png" width="110" alt="济南市中心医院"></td>
  </tr>
</table>

[智石科技](https://brtbeacon.cn/next/about) · [医院导诊方案](https://brtbeacon.cn/next/solution/sanitariumCases) · [全部 9 个示例](https://github.com/BRTMap/indoor-map-examples#demos)

## 科室目录与预约单对接

首页还可以查找药房、分诊台和电梯。

对接预约单时，先匹配业务科室和地图上的 `POI_ID` 或 `REGION_ID`。同名科室应同时显示楼层和诊区。实地定位需接入院内服务。

<a name="setup"></a>

## 接入自己的建筑

从[智石开放平台](https://open.brtmap.com)的「建筑与地图 → 建筑管理」核对建筑 ID 和地图访问令牌。

[地图 API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [室内定位](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK 交互示例](https://help.brtmap.com/online-example-threejs/index.html) · [智石科技官网](https://brtbeacon.cn/)

还没有项目配置？可以先在线体验，或[申请试用配置](#联系方式)。

## 本地运行

使用 Node.js 22 和 npm。

```sh
npm ci
npm run dev
```

在工程目录执行 `npm run build` 生成 `dist/`，运行 `npm run preview` 预览构建结果。

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/views/home/useHospitalDepartments.js](src/views/home/useHospitalDepartments.js) | 查看 `home2` 筛选配置、分页、加载失败重试和楼层重置。 |
| [src/views/home/Index.vue](src/views/home/Index.vue) | 查看科室名称如何显示，以及 `POI_ID` 或 `REGION_ID` 如何传给地图。 |
| [src/views/map/Index.vue](src/views/map/Index.vue) | 检查从首页进入地图后的地点处理。 |
| [src/components/map-route-planning/Index.vue](src/components/map-route-planning/Index.vue) | 接着查看起终点选择与路线面板。 |

## 接入前常见问题

**如何把预约单上的科室带到地图？**

用院方科室编码关联地图地点。一个科室有多个诊区时，结合院区、楼层和诊室号确认终点。联调时可用虚构预约信息验证。

**没有现场定位也能体验吗？**

可以。选择地图上已有的地点作起点，选择另一楼层的地点作终点，再启动模拟导航。跨楼层路线需要已连通的楼梯或电梯路网。

**能否接入现有应用？**

可先用 H5 验证选点与路线，再确认业务系统的科室、展位、门店或车位编号与地图 POI 的对应关系。微信小程序、支付宝小程序和原生 App 的定位接入见[定位文档](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html)。

[查看全部行业功能和在线体验](https://github.com/BRTMap/indoor-map-examples#demos)

<a name="项目咨询"></a>

## 联系方式

如需室内地图制作、跨楼层路网配置或现场定位接入，请邮件联系 [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com)，或用微信扫描下方二维码添加好友。添加时请备注 **BRTMap + 项目类型**，例如「BRTMap 展馆导览」。

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/hospital-indoor-navigation/docs/readme/wechat.png" alt="微信添加好友二维码" width="240" />

## 使用与授权

本仓库的原创示例应用源码采用 [Apache License 2.0](LICENSE)。遵守协议即可使用、修改和分发这些代码，包括用于商业项目。再分发时，请按协议第 4 条附上协议副本、标明修改过的文件，并保留适用的声明。署名信息见 [NOTICE](NOTICE)。

开源授权仅涵盖上述源码。使用其他资源时，请分别确认授权范围。

- BRTMap 地图、定位和导航 SDK，以及建筑地图、兴趣点（POI）数据和在线服务，适用各自的授权条款。部署时请使用自己获授权的 API 密钥和访问令牌。
- BRTMap 和其他品牌的名称、商标及标识归各自权利人所有。使用品牌标识须遵守相应的商标规则。
- 图片、视频、字体等素材及第三方依赖适用各自的许可条款。
