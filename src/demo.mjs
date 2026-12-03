// Independently assembled small seed bank. Live reference snapshots are fetched
// into D1 at runtime, not distributed as part of the MIT code license.
const a = (answer, tier, aliases = []) => ({ answer, tier, aliases });
export const DEMO = {
  dayNumber: 1, source: 'OpenKrillion sample bank',
  prompts: [
    { id: 'p1', text: 'Name a way to prepare potatoes', answers: [a('Mashed potatoes', 'plankton', ['mashed', 'mash']), a('French fries', 'plankton', ['fries', 'chips']), a('Baked potato', 'schooler', ['baked']), a('Gnocchi', 'rare'), a('Aligot', 'deepcut'), a('Pommes soufflées', 'krillion', ['pommes souffle'])] },
    { id: 'p2', text: 'Name an animal whose name is exactly four letters long', answers: [a('Lion', 'plankton'), a('Bear', 'plankton'), a('Wolf', 'schooler'), a('Ibex', 'rare'), a('Tahr', 'deepcut'), a('Mara', 'krillion')] },
    { id: 'p3', text: 'Name someone who has won an NBA Most Valuable Player award', answers: [a('Michael Jordan', 'plankton', ['jordan']), a('LeBron James', 'plankton', ['lebron']), a('Stephen Curry', 'schooler', ['steph curry']), a('Dirk Nowitzki', 'rare'), a('Dave Cowens', 'deepcut'), a('Bob Pettit', 'krillion')] },
    { id: 'p4', text: 'Name a chemical element whose symbol is one letter', answers: [a('Hydrogen', 'plankton', ['H']), a('Carbon', 'plankton', ['C']), a('Oxygen', 'plankton', ['O']), a('Sulfur', 'schooler', ['S', 'sulphur']), a('Boron', 'rare', ['B']), a('Tungsten', 'deepcut', ['W']), a('Yttrium', 'krillion', ['Y'])] },
    { id: 'p5', text: 'Name a type of station', answers: [a('Train station', 'plankton', ['railway station']), a('Police station', 'schooler'), a('Weather station', 'rare'), a('Tracking station', 'deepcut'), a('Ghost station', 'krillion')] },
    { id: 'p6', text: 'Name a country whose English name ends in the letter E', answers: [a('France', 'plankton'), a('Greece', 'plankton'), a('Chile', 'schooler'), a('Singapore', 'rare'), a('Belize', 'deepcut'), a('São Tomé and Príncipe', 'krillion', ['sao tome and principe'])] },
    { id: 'p7', text: 'Name a superhero team', answers: [a('Avengers', 'plankton', ['the avengers']), a('Justice League', 'schooler'), a('Teen Titans', 'rare'), a('Alpha Flight', 'deepcut'), a('Great Lakes Avengers', 'krillion')] },
  ],
};

export const DEMO_ZH = {
  source: 'OpenKrillion 简体中文示例题库',
  prompts: [
    { id: 'p1', text: '说出一道以土豆为主料的菜。', answers: [a('薯条', 'plankton'), a('土豆泥', 'plankton', ['马铃薯泥', '馬鈴薯泥']), a('酸辣土豆丝', 'schooler', ['酸辣马铃薯丝']), a('烤土豆', 'rare', ['烤马铃薯']), a('洋芋粑粑', 'deepcut'), a('法式奶酪土豆泥', 'krillion', ['Aligot'])] },
    { id: 'p2', text: '说出一种常用中文名恰好有两个汉字的动物。', answers: [a('狮子', 'plankton', ['獅子']), a('老虎', 'plankton'), a('海豚', 'schooler'), a('海牛', 'rare'), a('岩羊', 'deepcut'), a('鬣羚', 'krillion')] },
    { id: 'p3', text: '说出一位获得过 NBA 常规赛最有价值球员（MVP）的球员。', answers: [a('迈克尔·乔丹', 'plankton', ['乔丹', 'Michael Jordan']), a('勒布朗·詹姆斯', 'plankton', ['詹姆斯', 'LeBron James']), a('斯蒂芬·库里', 'schooler', ['库里', 'Stephen Curry']), a('德克·诺维茨基', 'rare', ['诺维茨基', 'Dirk Nowitzki']), a('戴夫·考恩斯', 'deepcut', ['考恩斯', 'Dave Cowens']), a('鲍勃·佩蒂特', 'krillion', ['佩蒂特', 'Bob Pettit'])] },
    { id: 'p4', text: '说出一种元素符号只有一个字母的化学元素。', answers: [a('氢', 'plankton', ['H']), a('碳', 'plankton', ['C']), a('氧', 'plankton', ['O']), a('硫', 'schooler', ['S']), a('硼', 'rare', ['B']), a('钨', 'deepcut', ['W', '鎢']), a('钇', 'krillion', ['Y', '釔']), a('氮', 'plankton', ['N']), a('氟', 'schooler', ['F']), a('磷', 'schooler', ['P']), a('钾', 'rare', ['K']), a('钒', 'deepcut', ['V']), a('碘', 'rare', ['I']), a('铀', 'rare', ['U'])] },
    { id: 'p5', text: '说出一种名称以“站”结尾的设施。', answers: [a('火车站', 'plankton', ['铁路车站']), a('地铁站', 'plankton'), a('公交站', 'schooler', ['公交车站']), a('气象站', 'rare'), a('地震监测站', 'deepcut', ['地震观测站']), a('卫星测控站', 'krillion')] },
    { id: 'p6', text: '说出一个七国集团（G7）的成员国。', answers: [a('法国', 'plankton'), a('英国', 'plankton'), a('日本', 'plankton'), a('美国', 'plankton'), a('德国', 'schooler'), a('加拿大', 'rare'), a('意大利', 'krillion')] },
    { id: 'p7', text: '说出一个漫画里的超级英雄团队。', answers: [a('复仇者联盟', 'plankton', ['复联', 'Avengers']), a('正义联盟', 'schooler', ['Justice League']), a('神奇四侠', 'schooler', ['Fantastic Four']), a('X战警', 'schooler', ['X-Men']), a('少年泰坦', 'rare', ['Teen Titans']), a('阿尔法战队', 'deepcut', ['Alpha Flight']), a('大湖复仇者', 'krillion', ['五大湖复仇者', 'Great Lakes Avengers'])] },
  ],
};
