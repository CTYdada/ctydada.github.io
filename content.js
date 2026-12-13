const portfolio = {
  name: "CTYdada", email: "", wechat: "CTYdada", resume: "",
  lead: "独立完成 120 分钟番茄 IP 漫剧，拥有 3 年剪辑经验。\n原创首集从 0 粉起步，获 18 万播放、8000+ 点赞。",
  bio: "我是 CTYdada，做了 3 年视频剪辑。\n从角色的第一张设定图到最后一次切镜，我独立完成 AI 漫剧的全流程制作。",
  credits: [
    ["美术把控","确定角色造型、场景色调和光影风格。"],
    ["分镜设计","安排景别与人物视线，决定何时揭示关键信息。"],
    ["生成与选片","多次生成镜头，筛选表演、构图和动作衔接。"],
    ["剪辑交付","把分散的镜头剪成连续的故事，也曾交付 AI 仿真人 MV。"]
  ],
  reference: {
    title:"《崩坏：星穹铁道》· 虚照揭晓身份", type:"外部参考  /  原视频 00:22–00:38",
    text:"虚照揭晓自己就是阿哈。人物从原本的场景落入星空，暗处的眼睛随之亮起。此处节选用于镜头分析。",
    file:"media/reference.mp4",cover:"media/reveal.webp"
  },
  films: [
    { id:"finale", title:"未来式修仙", type:"番茄 IP 漫剧  /  第 60 集 · 大结局", duration:"02:28", file:"media/finale.mp4", cover:"media/finale.webp",
      metrics:"全季 120 分钟　·　总播放 10 万",
      text:"2026 年 3 月 29 日至 8 月 26 日，独立完成整季制作。终章从殿前的授剑仪式展开，穿插人物眼神与军阵全景，最终将视线收回主角手心的一团蓝光。",
      facts:[["全季时长","120 分钟"],["全季总播放","10 万"],["个人职责","全流程制作"]] },
    { id:"pilot", title:"末世入侵，我的灵兽竟是宇宙之主？", type:"抖音原创漫剧  /  第 1 集", duration:"02:31", file:"media/pilot.mp4", cover:"media/pilot.webp",
      metrics:"0 粉启动　·　18 万播放　·　8000+ 点赞",
      text:"废墟中，一只巴掌大的灵兽自称宇宙之主。开场用它的体型和口气制造反差，到结尾才揭示它的真实尺度。独立负责美术、分镜、镜头生成与剪辑。",
      facts:[["发布时粉丝","0"],["首集播放","18 万"],["首集点赞","8000+"]],source:"https://v.douyin.com/3uiGcGHCwZo/",linkTitle:"去抖音看原作" },
    { id:"mv", title:"音乐MV《当阳谣》", type:"AI 仿真人音乐 MV  /  商业交付", duration:"03:09", file:"media/mv.mp4", cover:"media/mv.webp",
      metrics:"《当阳谣》　·　叙事音乐短片",
      text:"年幼时，奶奶在灶台旁做饭。长大后，他独自在外吃面。两段时空通过一顿饭相连，画面跟着《当阳谣》的歌声回到故乡。" }
  ],
  slides: [
    {src:"media/temple.webp",alt:"宗门洞府，金色殿门与云雾中的长阶",title:"宗门洞府",film:"finale",y:"62%",mobile:"58%"},
    {src:"media/pilot.webp",alt:"少年带着灵兽走进云港城",title:"末世入侵 · 云港城",film:"pilot",y:"36%",mobile:"40%"},
    {src:"media/mv.webp",alt:"奶奶把银杏叶递给男孩",title:"音乐MV《当阳谣》",film:"mv",y:"38%",mobile:"51%"}
  ],
  breakdown: {
    film:"pilot", title:"开场 18 秒，怎样从喜剧转入危机？",
    shots:[
      [0,"让灵兽先开口","画面里只有一只毛茸茸的小灵兽。它扬起翅膀，开口却自称宇宙之主。","media/bird.webp"],
      [2,"用同框揭示体型","切到少年俯身的侧面。他低头看着石块上的小家伙，上一句豪言立刻有了喜剧感。","media/glance.webp"],
      [13,"拉远，看清他们身后的世界","少年和灵兽缩到画面底部，右侧楼群间露出巨影。观众这才看到，他们离危险有多近。","media/city.webp"],
      [16,"让危险打断对话","楼体崩塌，烟尘几乎填满画面。用突如其来的动静，打断刚才轻松的对话。","media/smoke.webp"]
    ]
  }
};
