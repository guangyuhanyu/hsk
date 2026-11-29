/* =====================================================================
   DANH SÁCH BÀI · HSK 2.0 · Guangyu Hanyu
   Thêm bài mới: chép 1 dòng có sẵn, sửa số bài, tên bài và tên file.
   - Bài PDF: để file vào thư mục của cấp (vd hsk2/bai16.pdf), ghi pdf:'hsk2/bai16.pdf'
   - Bài HTML: ghi các phần trong parts (tên hiện trên nút : đường dẫn file)
   Thêm cấp mới (HSK 4, HSK 5): chép cả khối { id:'hsk2', ... } rồi sửa.
   Cấp có nhiều thẻ nhỏ (như HSK 3: Bài học / Ôn tập) thì dùng groups thay cho lessons.
===================================================================== */
window.GY_HSK = [
  {
    id: 'hsk1', label: 'HSK 1', hz: '一级',
    sub: 'Giáo trình chuẩn HSK 1 · 15 bài',
    groups: [ { id: 'baihoc', label: 'Bài học', lessons: [
      { n: 1,  t: '你好',                 pdf: 'hsk1/bai01.pdf' },
      { n: 2,  t: '谢谢你',               pdf: 'hsk1/bai02.pdf' },
      { n: 3,  t: '你叫什么名字？',       pdf: 'hsk1/bai03.pdf' },
      { n: 4,  t: '他是我的汉语老师',     pdf: 'hsk1/bai04.pdf' },
      { n: 5,  t: '她女儿今年二十岁',     pdf: 'hsk1/bai05.pdf' },
      { n: 6,  t: '我会说汉语',           pdf: 'hsk1/bai06.pdf' },
      { n: 7,  t: '今天几号？',           pdf: 'hsk1/bai07.pdf' },
      { n: 8,  t: '我想喝茶',             pdf: 'hsk1/bai08.pdf' },
      { n: 9,  t: '你儿子在哪儿工作？',   pdf: 'hsk1/bai09.pdf' },
      { n: 10, t: '我能坐这儿吗？',       pdf: 'hsk1/bai10.pdf' },
      { n: 11, t: '现在几点？',           pdf: 'hsk1/bai11.pdf' },
      { n: 12, t: '明天天气怎么样？',     pdf: 'hsk1/bai12.pdf' },
      { n: 13, t: '他在学做中国菜呢',     pdf: 'hsk1/bai13.pdf' },
      { n: 14, t: '他买了不少衣服',       pdf: 'hsk1/bai14.pdf' },
      { n: 15, t: '我是坐飞机来的',       pdf: 'hsk1/bai15.pdf' }
    ] },
      { id: 'ontap', label: 'Ôn tập', lessons: [
        { t: '总复习',   v: 'Ôn tập tổng hợp · thiếu nhi', href: 'hsk1/on-tap-tong-hop-thieu-nhi.html' },
        { t: '水平测试', v: 'Kiểm tra HSK 1 · thiếu nhi',  href: 'hsk1/kiem-tra-thieu-nhi.html' }
      ] }
    ]
  },
  {
    id: 'hsk2', label: 'HSK 2', hz: '二级',
    sub: 'Giáo trình chuẩn HSK 2 · 15 bài',
    groups: [ { id: 'baihoc', label: 'Bài học', lessons: [
      { n: 1,  t: '九月去北京旅游最好',       pdf: 'hsk2/bai01.pdf' },
      { n: 2,  t: '我每天六点起床',           pdf: 'hsk2/bai02.pdf' },
      { n: 3,  t: '左边那个红色的是我的',     pdf: 'hsk2/bai03.pdf' },
      { n: 4,  t: '这个工作是他帮我介绍的',   pdf: 'hsk2/bai04.pdf' },
      { n: 5,  t: '就买这件吧',               pdf: 'hsk2/bai05.pdf' },
      { n: 6,  t: '你怎么不吃了',             pdf: 'hsk2/bai06.pdf' },
      { n: 7,  t: '你家离公司远吗？',         pdf: 'hsk2/bai07.pdf' },
      { n: 8,  t: '让我想想再告诉你',         pdf: 'hsk2/bai08.pdf' },
      { n: 9,  t: '题太多，我没做完',         pdf: 'hsk2/bai09.pdf' },
      { n: 10, t: '别找了，手机在桌子上呢',   pdf: 'hsk2/bai10.pdf' },
      { n: 11, t: '他比我大三岁',             pdf: 'hsk2/bai11.pdf' },
      { n: 12, t: '你穿得太少了',             pdf: 'hsk2/bai12.pdf' },
      { n: 13, t: '门开着呢',                 pdf: 'hsk2/bai13.pdf' },
      { n: 14, t: '你看过那个电影吗？',       pdf: 'hsk2/bai14.pdf' },
      { n: 15, t: '新年就要到了',             pdf: 'hsk2/bai15.pdf' }
    ] },
      { id: 'ontap', label: 'Ôn tập', lessons: [
        { t: '复习 1–5',   v: 'Ôn tập bài 1–5',          href: 'hsk2/on-tap-bai01-05.html' },
        { t: '复习 6–10',  v: 'Ôn tập bài 6–10',         href: 'hsk2/on-tap-bai06-10.html' },
        { t: '复习 11–15', v: 'Ôn tập bài 11–15',        href: 'hsk2/on-tap-bai11-15.html' },
        { t: '综合复习',   v: 'Ôn tập tổng hợp bài 1–15', href: 'hsk2/on-tap-tong-hop-bai01-15.html' },
        { t: '衔接课',     v: 'Bài bổ sung', href: 'hsk2/bai-bo-sung.html' }
      ] }
    ]
  },
  {
    id: 'hsk3', label: 'HSK 3', hz: '三级', sub: 'Giáo trình chuẩn HSK 3 · 20 bài',
    groups: [ { id: 'baihoc', label: 'Bài học', lessons: [
      [1, '周末你有什么打算'], [2, '他什么时候回来'], [3, '桌子上放着很多饮料'],
      [4, '她总是笑着跟客人说话'], [5, '我最近越来越胖了'], [6, '怎么突然找不到了'],
      [7, '我跟她都认识五年了'], [8, '你去哪儿我就去哪儿'], [9, '她的汉语说得跟中国人一样好'],
      [10, '数学比历史难多了'], [11, '别忘了把空调关了'], [12, '把重要的东西放在我这儿吧'],
      [13, '我是走回来的'], [14, '你把水果拿过来'], [15, '其他都没什么问题'],
      [16, '我现在累得下了班就想睡觉'], [17, '谁都有办法看好你的“病”'], [18, '我相信他们会同意的'],
      [19, '你没看出来吗'], [20, '我被他影响了']
    ].map(function (x) {
      var n = (x[0] < 10 ? '0' : '') + x[0];
      return { n: x[0], t: x[1], parts: [
        ['Bài giảng',  'hsk3/bai' + n + '-bai-giang.html'],
        ['Từ vựng',    'hsk3/bai' + n + '-tu-vung.html'],
        ['Luyện dịch', 'hsk3/bai' + n + '-luyen-dich.html'],
        ['Flashcard',  'hsk3/bai' + n + '-flashcard.html']
      ]};
    }) },
      { id: 'ontap', label: 'Ôn tập', lessons: [
      { t: '复习 1–5',   v: 'Ôn tập bài 1–5',          href: 'hsk3/on-tap-bai01-05.html' },
      { t: '复习 6–10',  v: 'Ôn tập bài 6–10',         href: 'hsk3/on-tap-bai06-10.html' },
      { t: '复习 11–15', v: 'Ôn tập bài 11–15',        href: 'hsk3/on-tap-bai11-15.html' },
      { t: '复习 16–20', v: 'Ôn tập bài 16–20',        href: 'hsk3/on-tap-bai16-20.html' },
      { t: '综合复习',   v: 'Ôn tập tổng hợp bài 1–20', href: 'hsk3/on-tap-tong-hop-bai01-20.html' },
      { t: '衔接课',     v: 'Bài bổ sung', href: 'hsk3/bai-bo-sung.html' }
    ] }
    ]
  },
  {
    id: 'hsk4', label: 'HSK 4', hz: '四级', sub: 'Giáo trình chuẩn HSK 4 · 20 bài',
    groups: [
      { id: 'baihoc', label: 'Bài học', lessons: [
        { n: 11, t: '读书好，读好书，好读书', pdf: 'hsk4/bai11.pdf' },
        { n: 12, t: '用心发现世界',           pdf: 'hsk4/bai12.pdf' },
        { n: 13, t: '喝着茶看京剧',           pdf: 'hsk4/bai13.pdf' },
        { n: 14, t: '保护地球母亲',           pdf: 'hsk4/bai14.pdf' },
        { n: 15, t: '教育孩子的艺术',         pdf: 'hsk4/bai15.pdf' },
        { n: 16, t: '生活可以更美好',         pdf: 'hsk4/bai16.pdf' },
        { n: 17, t: '人与自然',               pdf: 'hsk4/bai17.pdf' },
        { n: 18, t: '科技与世界',             pdf: 'hsk4/bai18.pdf' },
        { n: 19, t: '生活味道',               pdf: 'hsk4/bai19.pdf' },
        { n: 20, t: '路上的风景',             pdf: 'hsk4/bai20.pdf' }
      ] },
      { id: 'ontap', label: 'Ôn tập', lessons: [
        { t: '复习 1–5',   v: 'Ôn tập bài 1–5',          href: 'hsk4/on-tap-bai01-05.html' },
        { t: '复习 6–10',  v: 'Ôn tập bài 6–10',         href: 'hsk4/on-tap-bai06-10.html' },
        { t: '复习 11–15', v: 'Ôn tập bài 11–15',        href: 'hsk4/on-tap-bai11-15.html' },
        { t: '复习 16–20', v: 'Ôn tập bài 16–20',        href: 'hsk4/on-tap-bai16-20.html' },
        { t: '综合复习',   v: 'Ôn tập tổng hợp bài 1–20', href: 'hsk4/on-tap-tong-hop-bai01-20.html' },
        { t: '衔接课',     v: 'Bài bổ sung', href: 'hsk4/bai-bo-sung.html' }
      ] }
    ]
  }
];
