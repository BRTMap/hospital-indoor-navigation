# 医院导诊与科室导航 · BRTMap

[English](README.en.md) · [全部在线体验](https://github.com/BRTMap/indoor-map-examples#demos) · [接入说明](#setup) · [项目咨询](mailto:cloud@brtbeacon.com?subject=BRTMap%20Hospital)

患者可以从科室目录或地图搜索进入诊区。接入院内定位后，也可从患者当前所在楼层和位置开始规划路线。

**[打开医院导诊](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html)** · [医院导诊方案](https://brtbeacon.cn/next/solution/sanitariumCases)

## 试一条路线

打开科室查询，选择 F1 或搜索「儿科中心」。设为终点后，手选一个出发地点，查看路线。也可从首页直接找药房、分诊台和电梯。

对接预约单时，先匹配业务科室和地图上的 `POI_ID` 或 `REGION_ID`。同名科室应同时显示楼层和诊区。实地定位需接入院内服务。

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://raw.githubusercontent.com/BRTMap/indoor-map-examples/main/docs/demos/hospital-directory.jpg" alt="医院导诊" width="205"></a>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/qr/hospital-indoor-navigation-brtmap.png" alt="医院导诊体验二维码" width="156"></a>
</p>

点击图片或扫描二维码打开手机端示例。

<a name="setup"></a>

## 接入自己的建筑

从[智石开放平台](https://open.brtmap.com)的「建筑与地图 → 建筑管理」核对建筑 ID 和地图访问令牌。

使用授权数据包时，在每个应用目录的 `public/local-data/` 放入下列文件。它们不随 Git 仓库分发，仅安装依赖或填写建筑 ID 和令牌无法生成这些文件。

- `project.json` 提供项目、建筑、应用配置和产品接口地址 `productApiOrigin`。
- `places.json` 提供地图地点、楼层和分类，地点必须与当前建筑匹配。
- `responses.json` 提供本地接口响应。产品接口和地图 SDK 仍需网络连接。

浏览器可以读取前端配置和静态文件。只使用允许公开给终端的数据，勿写入服务端密钥。

[地图 API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [室内定位](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK 交互示例](https://help.brtmap.com/online-example-threejs/index.html) · [智石科技官网](https://brtbeacon.cn/)

还没有项目配置？可以先在线体验，或[申请试用配置](mailto:cloud@brtbeacon.com?subject=BRTMap%20Hospital%20Demo%20Access)。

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

## 项目咨询

[cloud@brtbeacon.com](mailto:cloud@brtbeacon.com?subject=BRTMap%20Hospital) · 请说明场馆类型、楼栋和楼层数量、目标终端以及是否需要实时定位。

<img src="https://raw.githubusercontent.com/BRTMap/.github/main/profile/codex-clipboard-8cf5e88d-306d-4590-93f9-7828b750b506.png" alt="添加智石科技微信" width="156">

## 使用与授权

本仓库的原创示例应用源码采用 [Apache License 2.0](LICENSE)。遵守协议即可使用、修改和分发这些代码，包括用于商业项目。再分发时，请按协议第 4 条附上协议副本、标明修改过的文件，并保留适用的声明。署名信息见 [NOTICE](NOTICE)。

开源授权仅涵盖上述源码。使用其他资源时，请分别确认授权范围。

- BRTMap 地图、定位和导航 SDK，以及建筑地图、兴趣点（POI）数据和在线服务，适用各自的授权条款。部署时请使用自己获授权的 API 密钥和访问令牌。
- BRTMap 和其他品牌的名称、商标及标识归各自权利人所有。使用品牌标识须遵守相应的商标规则。
- 图片、视频、字体等素材及第三方依赖适用各自的许可条款。

<details>
<summary>智石科技合作品牌</summary>

<table>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-01.png" width="72" alt="华润"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-02.jpg" width="110" alt="银泰百货"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-03.jpg" width="110" alt="万达广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-04.jpg" width="76" alt="奥特莱斯"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-05.jpg" width="106" alt="华侨城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-06.jpg" width="110" alt="广州国际医药港"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/onepark.png" width="110" alt="湾悦城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-08.jpg" width="96" alt="大悦城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-09.jpg" width="110" alt="万科"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-10.jpg" width="88" alt="海雅缤纷城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-11.jpg" width="110" alt="万象天地"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-12.png" width="53" alt="壹方城"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-13.jpg" width="103" alt="立秀宝"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-14.jpg" width="107" alt="九方"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-15.jpg" width="54" alt="华南城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-16.jpg" width="110" alt="德汇"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-17.jpg" width="70" alt="建发集团"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-18.jpg" width="95" alt="V city"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-19.jpg" width="72" alt="杭州大厦501"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-20.jpg" width="110" alt="家汇生活广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-21.png" width="91" alt="义乌小商品城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-22.jpg" width="91" alt="新鸿基地产"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-23.png" width="110" alt="华润时代广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-24.png" width="91" alt="广铁集团"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/shanghai-metro.png" width="91" alt="上海地铁"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-26.png" width="93" alt="海口美兰国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-27.png" width="58" alt="青岛胶东国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-28.png" width="91" alt="长沙黄花国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/shenzhen-metro.png" width="110" alt="深圳地铁"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-30.png" width="91" alt="铁科院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-31.png" width="109" alt="成都铁路局"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/nanning-airport.png" width="110" alt="南宁吴圩国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-33.jpg" width="110" alt="武汉铁路局"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-34.png" width="110" alt="金科智汇谷"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-35.jpg" width="91" alt="新加坡樟宜机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-36.png" width="110" alt="天安云谷"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/xian-olympic.png" width="110" alt="西安奥体中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-38.png" width="110" alt="烟台八角湾国际会展中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-39.png" width="110" alt="国际橡塑展"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/shenzhen-world.png" width="110" alt="深圳国际会展中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-41.png" width="110" alt="成都市文化馆"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-42.png" width="110" alt="南国书香节"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-43.png" width="110" alt="锦州市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-44.png" width="110" alt="绵阳市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-45.png" width="110" alt="兰州大学第一医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-46.png" width="110" alt="湖南省肿瘤医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/jinan-hospital.png" width="110" alt="济南市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-48.png" width="110" alt="苍南县人民医院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-49.png" width="110" alt="上海杨浦区市东医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-50.png" width="110" alt="海宁市中医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-51.png" width="110" alt="浙江省天台县人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-52.png" width="110" alt="榆林康复医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-53.png" width="110" alt="浙江省舟山医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-54.png" width="110" alt="上海杨浦区中医医院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-55.png" width="110" alt="东胜区人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-56.png" width="110" alt="安徽省第二人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-57.png" width="110" alt="医数通"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-58.jpg" width="91" alt="心智医联"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-59.png" width="102" alt="香港城市大学"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-60.png" width="76" alt="香港理工大学"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/tongji.png" width="110" alt="同济大学"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-62.png" width="110" alt="无限极"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-63.png" width="110" alt="科拓停车"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-64.png" width="93" alt="海康威视"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-65.png" width="91" alt="慧聪网"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-66.png" width="91" alt="雷士照明"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-67.png" width="110" alt="艾科智泊"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-68.png" width="110" alt="富士智能"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-69.png" width="91" alt="格力"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-70.png" width="96" alt="博思高"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-71.png" width="91" alt="大华"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-72.png" width="91" alt="普华永道"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-73.png" width="91" alt="立方"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-74.jpg" width="91" alt="华为"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/baidu.png" width="80" alt="百度"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/china-telecom.png" width="110" alt="中国电信"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/brand-77.png" width="110" alt="中国联通"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/hospital-indoor-navigation/readme/partners/alibaba.png" width="91" alt="阿里巴巴"></td>
  </tr>
</table>

[智石科技官网 · 合作品牌](https://brtbeacon.cn/next/about#partners)

</details>
