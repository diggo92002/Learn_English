// Six useful words or phrases for each five-sentence lesson group.
// Every English entry appears in one of that group's example sentences.
const lessonWordLines = {
  airport: `check-in|報到;counter|櫃檯;passport|護照;boarding pass|登機證;gate|登機門;flight|航班
check in|辦理報到;online|線上;close|關閉;booking reference|訂位代號;window seat|靠窗座位;aisle seat|靠走道座位
seats|座位;together|在一起;change|更換;bags|行李袋;weight limit|重量限制;excess baggage fee|超重行李費
carry|攜帶;plane|飛機;suitcase|行李箱;scale|磅秤;fragile|易碎的;luggage tag|行李吊牌
laptop|筆記型電腦;liquids|液體;clear bag|透明袋;security|安檢;pockets|口袋;scan|掃描
jacket|外套;scanner|掃描器;selected|被選中的;separate line|獨立隊伍;families|家庭;security wait|安檢等候時間
departure board|出發航班資訊看板;delayed|延誤的;departure time|起飛時間;gate number|登機門號碼;gate twelve|十二號登機門;find|找到
walking distance|步行距離;shuttle|接駁車;terminal|航廈;flight|航班;nearest|最近的;information desk|服務台
boarding|登機;boarding group|登機組別;priority boarding|優先登機;boarding pass|登機證;begin|開始;ready|準備好的
board|登機;booked|訂滿的;stroller|嬰兒推車;gate-checked bag|登機門托運行李;final boarding call|最後登機通知;announced|已宣布的
book|預訂;one-way|單程;round-trip|來回;fare|票價;cancel|取消;refund|退款
change|更改;date|日期;earlier|較早的;later|較晚的;fee|手續費;confirm|確認
standby|候補;waiting list|候補名單;direct|直飛;layover|轉機停留;airline|航空公司;upgrade|升等
kiosk|自助報到機;print|列印;scan|掃描;screen|螢幕;help|協助;e-ticket|電子機票
spell|拼寫;last name|姓;expired|過期的;visa|簽證;return ticket|回程票;document|文件
overbooked|超賣;volunteer|自願者;voucher|兌換券;compensation|補償;seat assignment|座位分配;counter agent|櫃檯人員
front|前方;back|後方;middle seat|中間座位;legroom|腿部空間;window|窗戶;row|排
switch|交換;next to|在旁邊;parent|家長;exit row|緊急出口排;assist|協助;extra charge|額外費用
backpack|背包;tag|吊牌;handle|把手;lock|鎖;heavy|重的;kilos|公斤
oversized|超大的;sports equipment|運動器材;fishing rod|釣竿;drop-off|托運處;receipt|收據;prepaid|預付的
lithium battery|鋰電池;power bank|行動電源;prohibited|禁止的;remove|取出;inspect|檢查;declare|申報
tray|托盤;belt|皮帶;coins|硬幣;keys|鑰匙;watch|手錶;metal|金屬
alarm|警報;pat-down|拍身檢查;medication|藥物;prescription|處方箋;implant|植入物;officer|安檢人員
confiscate|沒收;dispose|丟棄;empty bottle|空瓶;refill|裝水;random check|抽查;cooperation|配合
immigration|移民署;purpose|目的;visit|拜訪;stay|停留;nights|晚;holiday|度假
fingerprints|指紋;camera|鏡頭;stamp|章;address|地址;occupation|職業;form|表格
customs|海關;goods|物品;duty|關稅;cash|現金;alcohol|酒類;quarantine|檢疫
on time|準時;screen|看板;status|狀態;minutes|分鐘;hour|小時;announcement|廣播
canceled|取消的;weather|天氣;typhoon|颱風;reschedule|重新安排;hotel|飯店;meal|餐點
mechanical|機械的;maintenance|維修;crew|組員;runway|跑道;further notice|進一步通知;apologize|道歉
connecting|轉接的;transfer|轉機;follow|跟著;signs|指標;train|電車;floor|樓層
missed|錯過;connection|轉機班機;tight|緊迫的;hurry|趕快;next available|下一班可搭的;again|再次
transit|過境;rebook|改訂;through|直掛;claim|領取;leave|離開;lounge|貴賓室
seat|座位;charge|充電;restroom|洗手間;water fountain|飲水機;snack|點心;kill time|打發時間
duty-free|免稅的;perfume|香水;souvenir|紀念品;exchange|兌換;currency|貨幣;pick up|領取
zone|區;wait|等候;called|被叫到;aisle|走道;line up|排隊;now boarding|正在登機
priority|優先;assistance|協助;wheelchair|輪椅;elderly|年長的;infant|嬰兒;jet bridge|空橋
overhead bin|置物櫃;under|下方;fit|放得下;lift|抬;belongings|隨身物品;space|空間
seatbelt|安全帶;fasten|繫緊;upright|豎直;tray table|餐桌板;shade|遮陽板;airplane mode|飛航模式
chicken|雞肉;fish|魚;drink|飲料;tomato juice|番茄汁;napkin|餐巾紙;finished|吃完的
special meal|特別餐;vegetarian|素食;allergy|過敏;nuts|堅果;hot water|熱水;later|稍後
blanket|毯子;pillow|枕頭;headphones|耳機;cold|冷的;light|燈;call button|服務鈴
recline|後仰;kicking|踢;movie|電影;subtitles|字幕;wake|叫醒;meal service|供餐
dizzy|頭暈;nauseous|想吐;motion sickness|暈機;airsick bag|嘔吐袋;headache|頭痛;doctor|醫生
turbulence|亂流;remain|保持;oxygen mask|氧氣罩;life vest|救生衣;emergency exit|緊急出口;instructions|指示
land|降落;local time|當地時間;welcome|歡迎;deplane|下飛機;careful|小心的;arrival|抵達
baggage claim|行李提領處;carousel|轉盤;cart|推車;suitcase|行李箱;ribbon|緞帶;mine|我的
missing|遺失的;damaged|損壞的;wheel|輪子;report|申報;description|描述;deliver|寄送
claim|理賠;insurance|保險;reimburse|報銷;reference number|受理編號;track|追蹤;within|在…之內
taxi|計程車;bus|公車;airport express|機場快線;ticket|車票;downtown|市區;stop|站
parking|停車;parking lot|停車場;rental car|租車;driver's license|駕照;shuttle|接駁車;curb|路邊
locker|置物櫃;store|寄放;lost and found|失物招領;left|遺留;Wi-Fi|無線網路;SIM card|SIM卡
showers|淋浴間;sleep|睡覺;overnight|過夜;pharmacy|藥局;prayer room|祈禱室;nursing room|哺乳室
diaper|尿布;formula|配方奶;baby food|副食品;pet|寵物;carrier|提籠;vaccination|疫苗接種
complaint|申訴;manager|主管;policy|規定;exception|例外;in writing|書面;resolve|解決
escalator|手扶梯;elevator|電梯;straight|直走;upstairs|樓上;opposite|對面;end of the hall|走廊盡頭
miles|里程;member|會員;access|使用資格;guest|同行賓客;points|點數;expire|到期
tax refund|退稅;invoice|收據;export|出境攜出;validate|蓋章認證;unopened|未拆封的;refund counter|退稅櫃台
excuse me|不好意思;pardon|請再說一次;slowly|慢慢地;write down|寫下;understand|理解;appreciate|感謝
first time|第一次;business trip|出差;relatives|親戚;excited|興奮的;nervous|緊張的;journey|旅程
return|回程;enjoy|享受;safe|平安的;see you|再見;home|家;memories|回憶`,
  restaurant: `menu|菜單;recommend|推薦;bill|帳單;table|桌位;reservation|訂位;have a table|有空桌
wait|等候;window|窗戶;outdoor seating|戶外座位;high chair|兒童椅;quieter|更安靜的;table|桌位
taken|有人使用的;waiting|正在等候;English menu|英文菜單;pictures|照片;today's special|今日特餐;person|人
popular dish|熱門餐點;explain|解釋;rice|飯;soup|湯;meal|餐點;side dishes|配菜
ready to order|準備點餐;chicken salad|雞肉沙拉;same|相同的;without onions|不加洋蔥;spicy|辣的;friend|朋友
sauce|醬汁;substitute|替換;fries|薯條;egg|蛋;portion|份量;share|分享
vegetarian|素食的;vegans|純素者;peanuts|花生;allergic|過敏的;shellfish|貝類;broth|高湯
dairy|乳製品;gluten-free|無麩質的;allergy|過敏;fish|魚;raw|生的;cooked|煮熟的
water|水;sparkling water|氣泡水;coffee|咖啡;sugar|糖;iced|冰的;nonalcoholic|無酒精的
tea|茶;juice|果汁;pitcher|壺;refill|續杯;straw|吸管;cup|杯子
host|帶位人員;walk-in|現場候位;available|有空位的;minutes|分鐘;name|名字;list|名單
number|號碼;called|叫到;line|隊伍;outside|外面;text|傳簡訊;ready|準備好
booth|卡座;corner|角落;upstairs|樓上;air conditioner|冷氣;chair|椅子;room|空位
smoking|吸菸;wheelchair|輪椅;stroller|嬰兒車;together|一起;private room|包廂;entrance|入口
outlet|插座;phone|手機;coat|外套;hang|掛;bag|包包;basket|置物籃
lunch set|午間套餐;breakfast|早餐;dinner|晚餐;served|供應;until|直到;page|頁
QR code|行動條碼;scan|掃描;app|應用程式;photo|照片;price|價格;tax|稅
minimum charge|低消;service charge|服務費;set menu|套餐;à la carte|單點;seasonal|季節限定;sold out|賣完
signature|招牌;chef|主廚;local|在地;fresh|新鮮;homemade|手工自製;favorite|最愛
grilled|燒烤的;fried|油炸的;steamed|清蒸的;sweet|甜的;sour|酸的;salty|鹹的
tender|軟嫩;crispy|酥脆;chewy|有嚼勁;creamy|濃郁滑順;rich|濃厚;light|清爽
first|先;start|開始;main course|主菜;dessert|甜點;later|晚一點;also|也
medium|五分熟;well done|全熟;rare|三分熟;egg yolk|蛋黃;runny|半熟流動;toasted|烤過的
size|大小;large|大份;medium-sized|中份;half|一半;extra|加量;enough|足夠
change|更改;cancel|取消;instead|改成;already|已經;kitchen|廚房;add|追加
garlic|蒜;cilantro|香菜;green onion|蔥;pepper|胡椒;leave out|不要放;a little|一點點
ice|冰塊;less|少一點;warm|溫的;hot|熱的;lemon|檸檬;syrup|糖漿
pork|豬肉;beef|牛肉;halal|清真;lard|豬油;alcohol|酒精;cooking|料理
low-salt|少鹽;oil|油;calories|熱量;diabetic|糖尿病的;pregnant|懷孕的;raw food|生食
nuts|堅果;egg-free|不含蛋;soy|大豆;wheat|小麥;sesame|芝麻;ingredients|成分
undercooked|沒熟;pink|粉紅色;burnt|燒焦;reheat|加熱;cold|冷掉的;replace|更換
share plates|分食盤;spoon|湯匙;fork|叉子;chopsticks|筷子;napkin|餐巾紙;knife|刀子
enjoy|享用;careful|小心;plate|盤子;everything|全部;arrived|到了;looks|看起來
missing|少了;still|仍然;long|久;wrong|錯的;didn't order|沒有點;check on|查看
hair|頭髮;dirty|髒的;glass|玻璃杯;spill|打翻;wipe|擦;manager|店長
still water|無氣泡水;soda|汽水;milk|牛奶;soy milk|豆漿;black tea|紅茶;green tea|綠茶
wine|葡萄酒;beer|啤酒;draft|生啤;bottle|瓶;glass of|一杯;pair|搭配
ice cream|冰淇淋;scoop|球;flavor|口味;cake|蛋糕;slice|片;pudding|布丁
birthday|生日;candle|蠟燭;surprise|驚喜;bring out|端出來;dinner|晚餐;photo|照片
check|帳單;pay|付款;cash|現金;credit card|信用卡;accept|接受;separately|分開
mobile payment|行動支付;receipt|收據;total|總額;change|找零;keep|留下;tip|小費
mistake|錯誤;charged|收費;twice|兩次;discount|折扣;coupon|優惠券;apply|適用
takeout|外帶;for here|內用;to go|帶走;box|盒子;leftovers|剩菜;pack|打包
pick up|取餐;online order|線上訂單;delivery|外送;address|地址;bag|袋子;utensils|餐具
book|預訂;tonight|今晚;party|一行人;time slot|時段;confirm|確認;deposit|訂金
running late|會遲到;hold|保留;cancel|取消;reschedule|改期;fee|費用;no-show|未到
sandwich|三明治;pancake|鬆餅;bacon|培根;scrambled|炒的;combo|組合;refill|續杯
burger|漢堡;meal deal|超值套餐;drink|飲料;ketchup|番茄醬;drive-through|得來速;upgrade|升級
latte|拿鐵;americano|美式咖啡;oat milk|燕麥奶;shot|濃縮份數;password|密碼;Wi-Fi|無線網路
laptop|筆電;time limit|用餐時限;quiet|安靜;seat|座位;last order|最後點餐;close|打烊
buffet|自助餐;all-you-can-eat|吃到飽;station|取餐區;leftover|剩下;adult|大人;child|小孩
hot pot|火鍋;broth|湯底;slice|肉片;dipping sauce|沾醬;burner|爐子;refill|加湯
stall|攤位;night market|夜市;portion|份;spicy powder|辣粉;queue|排隊;taste|試吃
hungry|餓;full|飽;delicious|好吃;try|嘗試;bite|一口;treat|請客
recommend|推薦;again|再次;atmosphere|氣氛;service|服務;worth|值得;compliments|讚美
split|平分;bill|帳單;owe|欠;transfer|轉帳;share|份額;round up|湊整數
apologize|道歉;right away|馬上;on the house|本店招待;inconvenience|不便;remake|重做;satisfied|滿意
ready|準備好;anything else|還需要什麼;how many|幾位;follow|跟隨;moment|片刻;recommendation|推薦
restroom|洗手間;downstairs|樓下;parking|停車;nearby|附近;smoking area|吸菸區;exit|出口
left|忘了拿;umbrella|雨傘;wallet|錢包;yesterday|昨天;found|找到;claim|認領
closing|打烊;soon|快要;finish|吃完;stay|停留;holiday|假日;open|營業
vegetable|蔬菜;meat|肉;seafood|海鮮;noodles|麵;plain|清淡;mixed|綜合
familiar|熟悉;adventurous|勇於嘗鮮;classic|經典;special|特別;crowd|人群;regular|常客
clear|收走;finished|用完;refill|加滿;fresh plate|新盤子;tissue|面紙;tongs|夾子
heat|加熱;baby food|嬰兒食品;kids menu|兒童餐;small bowl|小碗;cut|切開;pieces|塊
restaurant|餐廳;around here|這附近;walk|走路;corner|轉角;crowded|擁擠;open late|開很晚
celebrate|慶祝;group|團體;set price|固定價格;per head|每人;arrange|安排;decorate|布置
noisy|吵;music|音樂;turn down|調小;bright|亮;draft|冷風;smell|味道
one more|再一個;another|另一個;same again|照舊;side|配菜;share|分著吃;plenty|很多
keep|保存;fridge|冰箱;today|今天;room temperature|室溫;microwave|微波;container|容器
goodbye|再見;welcome|歡迎;come back|再來;evening|晚上;card|名片;review|評價`,
  work: `meeting|會議;update|更新；進度;appreciate|感謝;feedback|回饋;weekend|週末;quick chat|簡短交談
working from home|在家工作;show|示範;getting used to|逐漸習慣;system|系統;contact|聯絡;started|開始
schedule|安排;o'clock|點鐘;move|改期;calendar invite|行事曆邀請;agenda|議程;Thursday|星期四
update|更新；進度;hear|聽見;share my screen|分享畫面;speak|說話;slowly|慢慢地;missed|沒聽到
repeat|重複;main point|重點;understand|理解;timeline|時程;agree|同意;suggestion|建議
differently|不同地;explore|探討;option|選項;information|資訊;decision|決定;Friday|星期五
deadline|截止日期;draft|草稿;review|審閱;document|文件;revised version|修訂版本;work|工作
on track|如期進行;numbers|數字;extend|延長;deadline|截止日期;final report|最終報告;changes|變動
latest file|最新檔案;attachment|附件;wrong version|錯誤版本;link|連結;email|電子郵件;copy me|副本寄給我
follow up|追蹤;client|客戶;quickly|很快地;confirm|確認;writing|書面;unclear|不清楚的
nice to meet|很高興認識;department|部門;joined|加入;colleague|同事;lunch|午餐;coffee break|休息時間
how's it going|最近如何;busy|忙;week|週;holiday|假期;enjoy|享受;see you|再見
favor|幫忙;moment|片刻;lend|借;charger|充電器;appreciate it|感謝;owe|欠
leave early|早退;day off|休假;sick leave|病假;cover|代班;back|回來;out of office|不在辦公室
printer|印表機;paper|紙;jam|卡紙;scanner|掃描器;toner|碳粉;repair|維修
password|密碼;reset|重設;log in|登入;account|帳號;locked|鎖住;IT team|資訊團隊
network|網路;restart|重新啟動;update|更新;crash|當機;backup|備份;install|安裝
remote|遠端;online|在線;status|狀態;available|有空的;camera|鏡頭;headset|耳麥
connection|連線;frozen|畫面停住;mute|靜音;unmute|解除靜音;rejoin|重新加入;background|背景
meeting room|會議室;booked|被預訂;projector|投影機;floor|樓層;capacity|容納人數;reserve|預約
reschedule|改期;conflict|衝突;earlier|提早;postpone|延後;slot|時段;works for me|我可以
attend|出席;invite|邀請;optional|非必要;required|必要;minutes|會議紀錄;host|主持
get started|開始;purpose|目的;item|項目;move on|進行下一項;time|時間;wrap up|收尾
interrupt|打斷;finish|說完;clarify|說明清楚;example|例子;summarize|摘要;follow|跟上
action item|待辦事項;owner|負責人;due date|到期日;recap|回顧;next step|下一步;adjourn|散會
opinion|意見;point of view|觀點;concern|疑慮;support|支持;disagree|不同意;fair|合理
brainstorm|腦力激盪;idea|想法;approach|做法;alternative|替代方案;pros and cons|優缺點;feasible|可行
vote|投票;majority|多數;approve|核准;reject|否決;pending|待定;final|最終
priority|優先事項;budget|預算;resource|資源;risk|風險;trade-off|取捨;impact|影響
progress|進度;milestone|里程碑;complete|完成;half|一半;ahead|超前;behind|落後
blocked|卡住;waiting for|等待;issue|問題;solve|解決;workaround|暫時解法;escalate|往上呈報
bug|程式錯誤;reproduce|重現;fix|修正;test|測試;deploy|部署;release|發布
code review|程式審查;merge|合併;branch|分支;requirement|需求;spec|規格;rollback|回復版本
production line|產線;defect|不良品;yield|良率;inspect|檢驗;shift|班;maintenance|保養
safety|安全;helmet|安全帽;goggles|護目鏡;emergency|緊急;evacuate|疏散;report|通報
timetable|時間表;urgent|緊急;as soon as possible|盡快;by tonight|今晚前;in advance|事先;delay|延遲
realistic|實際;estimate|估計;buffer|緩衝;workload|工作量;overtime|加班;manage|處理
attach|附上;reply|回覆;forward|轉寄;subject|主旨;inbox|收件匣;spam|垃圾郵件
shared folder|共用資料夾;permission|權限;upload|上傳;download|下載;save|儲存;template|範本
spreadsheet|試算表;chart|圖表;slide|投影片;figure|數字;typo|錯字;format|格式
quote|報價;order|訂單;contract|合約;sign|簽署;invoice|發票;payment|付款
complaint|客訴;apologize|道歉;refund|退款;replacement|換貨;investigate|調查;resolve|解決
visit|拜訪;demo|展示;proposal|提案;interested|有興趣;contact person|聯絡窗口;keep in touch|保持聯絡
business trip|出差;flight|班機;hotel|飯店;expense|費用;claim|報帳;itinerary|行程表
visitor|訪客;reception|櫃台;badge|識別證;sign in|簽到;escort|陪同;lobby|大廳
training|訓練;session|場次;register|報名;material|教材;certificate|證書;quiz|測驗
goal|目標;performance|表現;improve|改進;strength|優點;promotion|升遷;career|職涯
position|職位;experience|經驗;resume|履歷;skill|技能;salary|薪資;notice period|預告期
presentation|簡報;overview|概要;section|部分;highlight|重點說明;conclusion|結論;questions|問題
trend|趨勢;increase|增加;decrease|減少;compare|比較;data|資料;source|來源
help|幫忙;stuck|卡住;explain|解釋;again|再一次;sure|當然;happy to|很樂意
handover|交接;responsible|負責;note|筆記;in progress|進行中;pick up|接手;contact list|聯絡清單
thanks|謝謝;sorry|抱歉;my fault|我的錯;no worries|沒關係;great job|做得好;support|支援
purchase|採購;supplier|供應商;lead time|交期;stock|庫存;sample|樣品;delivery|交貨
done|做完;head home|回家;traffic|交通;tomorrow|明天;lights|燈;lock|鎖
calling|來電;hold on|稍等;transfer|轉接;message|留言;call back|回電;line|線路
commute|通勤;train|火車;park|停車;late|遲到;on my way|在路上;shuttle|交通車
follow-up|後續;summary|摘要;share|分享;absent|缺席;catch up|補上進度;record|錄影
quality|品質;standard|標準;measure|量測;result|結果;root cause|根本原因;prevent|預防
server|伺服器;down|當掉;access|存取;error|錯誤;screenshot|截圖;version|版本
assign|指派;task|任務;divide|分配;volunteer|自願;take over|接手;share the load|分擔
form|表單;fill out|填寫;submit|送出;signature|簽名;HR|人資;policy|規定
team lunch|部門聚餐;join us|一起來;sign up|報名;party|聚會;gift|禮物;welcome|歡迎
misunderstanding|誤會;clear up|釐清;expectation|期待;align|取得共識;transparent|透明;feedback loop|回饋循環
focus|專注;meeting-free|不開會的;reminder|提醒;calendar|行事曆;block|保留;finish|完成`
};

const lessonWords = Object.fromEntries(Object.entries(lessonWordLines).map(([scene, lines]) => [scene,
  lines.split('\n').map(group => group.split(';').map(entry => {
    const [en, zh] = entry.split('|');
    return { id: `lesson-${scene}-${en.toLowerCase().replace(/[^a-z]+/g, '-')}`, en, zh, type: en.includes(' ') ? 'phrase' : 'word' };
  }))
]));
