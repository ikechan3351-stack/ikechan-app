// 漢字ガンバ英語版（Kanji Ganba）のデータ。tools/build-kanji-en.py で 作る。手で なおさない
// 字|音|訓|ことば|よみ|絵文字|例文|学年|JLPT|字の意味|ことばの意味|例文の読み|例文の英訳
window.KANJI_EN = {
raw: `
一|イチ・イツ|ひと・ひと(つ)|一つ|ひとつ|☝️|にんじんが 一つ あります。|1|5|one|one (thing)|にんじん が ひとつ あります。|There is one carrot.
二|ニ|ふた・ふた(つ)|二|に|2️⃣|二人で あるきます。|1|5|two|two|ふたり で あるきます。|Two people walk together.
三|サン|み・み(っつ)|三|さん|3️⃣|おにぎりが 三こ あります。|1|5|three|three|おにぎり が さんこ あります。|There are three rice balls.
四|シ|よ・よん・よ(っつ)|四|よん|4️⃣|四月に 一年生に なりました。|1|5|four|four|しがつ に いちねんせい に なりました。|I became a first grader in April.
五|ゴ|いつ・いつ(つ)|五|ご|5️⃣|五人で あそびます。|1|5|five|five|ごにん で あそびます。|Five of us play together.
六|ロク|む・む(っつ)・むい|六|ろく|6️⃣|六じに かえります。|1|5|six|six|ろくじ に かえります。|I go home at six o'clock.
七|シチ|なな・なな(つ)・なの|七|なな|7️⃣|七じに おきます。|1|5|seven|seven|しちじ に おきます。|I get up at seven o'clock.
八|ハチ|や・や(っつ)・よう|八|はち|8️⃣|みかんが 八こ あります。|1|5|eight|eight|みかん が はちこ あります。|There are eight mandarin oranges.
九|キュウ・ク|ここの・ここの(つ)|九|きゅう|9️⃣|九まで かぞえます。|1|5|nine|nine|きゅう まで かぞえます。|I count up to nine.
十|ジュウ|とお・と|十|じゅう|🔟|十まで かぞえます。|1|5|ten|ten|じゅう まで かぞえます。|I count up to ten.
百|ヒャク|—|百|ひゃく|💯|テストで 百てんを とりました。|1|5|hundred|hundred|テスト で ひゃくてん を とりました。|I got 100 points on the test.
千|セン|ち|千円|せんえん|💴|千円さつです。|1|5|thousand|1,000 yen|せんえんさつ です。|It is a 1,000-yen bill.
円|エン|まる(い)|円|えん|🪙|十円玉が あります。|1|5|yen; circle|yen|じゅうえんだま が あります。|There is a 10-yen coin.
王|オウ|—|王さま|おうさま|🤴|王さまが いすに すわって います。|1|3|king|king|おうさま が いす に すわって います。|The king is sitting on a chair.
玉|ギョク|たま|玉|たま|🔮|玉を ころがします。|1|2|ball; jewel|ball|たま を ころがします。|I roll a ball.
日|ニチ・ジツ|ひ・か|日|ひ|☀️|日が のぼります。|1|5|sun; day|sun|ひ が のぼります。|The sun rises.
月|ゲツ・ガツ|つき|月|つき|🌙|よるに 月が 見えます。|1|5|moon; month|moon|よる に つき が みえます。|I can see the moon at night.
火|カ|ひ・ほ|火|ひ|🔥|火が もえて います。|1|5|fire|fire|ひ が もえて います。|A fire is burning.
水|スイ|みず|水|みず|💧|水を のみます。|1|5|water|water|みず を のみます。|I drink water.
木|モク・ボク|き・こ|木|き|🌳|木に のぼります。|1|5|tree; wood|tree|き に のぼります。|I climb a tree.
金|キン・コン|かね・かな|お金|おかね|💰|お金を 大じに します。|1|5|gold; money|money|おかね を だいじ に します。|I take good care of my money.
土|ド・ト|つち|土|つち|🟫|土を ほります。|1|5|soil; earth|soil|つち を ほります。|I dig the soil.
山|サン|やま|山|やま|⛰️|山に のぼります。|1|5|mountain|mountain|やま に のぼります。|I climb a mountain.
川|セン|かわ|川|かわ|🏞️|川で さかなが およぎます。|1|5|river|river|かわ で さかな が およぎます。|Fish swim in the river.
田|デン|た|田んぼ|たんぼ|🌾|田んぼで おこめを つくります。|1|4|rice field|rice field|たんぼ で おこめ を つくります。|Rice is grown in the rice field.
上|ジョウ|うえ・あ(げる)・のぼ(る)|上|うえ|⬆️|つくえの 上に 本が あります。|1|5|up; above|top; on|つくえ の うえ に ほん が あります。|There is a book on the desk.
下|カ・ゲ|した・さ(げる)・くだ(る)・お(りる)|下|した|⬇️|つくえの 下に ねこが います。|1|5|down; below|under|つくえ の した に ねこ が います。|There is a cat under the desk.
中|チュウ|なか|中|なか|📦|はこの 中を 見ます。|1|5|middle; inside|inside|はこ の なか を みます。|I look inside the box.
右|ウ・ユウ|みぎ|右|みぎ|👉|右手を あげます。|1|5|right|right|みぎて を あげます。|I raise my right hand.
左|サ|ひだり|左|ひだり|👈|左手を あげます。|1|5|left|left|ひだりて を あげます。|I raise my left hand.
大|ダイ・タイ|おお・おお(きい)|大きい|おおきい|🐘|ぞうは 大きいです。|1|5|big|big|ぞう は おおきい です。|Elephants are big.
小|ショウ|ちい(さい)・こ・お|小さい|ちいさい|🐜|ありは 小さいです。|1|5|small|small|あり は ちいさい です。|Ants are small.
人|ジン・ニン|ひと|人|ひと|🧑‍🤝‍🧑|人が ならんで います。|1|5|person|person; people|ひと が ならんで います。|People are standing in a line.
子|シ・ス|こ|子ども|こども|🧒|子どもが あそんで います。|1|5|child|child|こども が あそんで います。|Children are playing.
女|ジョ・ニョ|おんな・め|女の子|おんなのこ|👧|女の子が わらって います。|1|5|woman|girl|おんなのこ が わらって います。|A girl is laughing.
男|ダン・ナン|おとこ|男の子|おとこのこ|👦|男の子が はしって います。|1|5|man|boy|おとこのこ が はしって います。|A boy is running.
目|モク・ボク|め・ま|目|め|👁️|目を とじます。|1|4|eye|eye|め を とじます。|I close my eyes.
口|コウ・ク|くち|口|くち|👄|口を 大きく あけます。|1|4|mouth|mouth|くち を おおきく あけます。|I open my mouth wide.
耳|ジ|みみ|耳|みみ|👂|耳で 音を ききます。|1|3|ear|ear|みみ で おと を ききます。|I hear sounds with my ears.
手|シュ|て|手|て|✋|手を あらいます。|1|4|hand|hand|て を あらいます。|I wash my hands.
足|ソク|あし・た(りる)|足|あし|🦶|足で ボールを けります。|1|4|foot; leg|foot|あし で ボール を けります。|I kick the ball with my foot.
力|リョク・リキ|ちから|力|ちから|💪|力もちです。|1|4|power; strength|power|ちからもち です。|I am very strong.
立|リツ|た(つ)・た(てる)|立つ|たつ|🧍|せすじを のばして 立ちます。|1|4|stand|to stand|せすじ を のばして たちます。|I stand up straight.
休|キュウ|やす(む)|休む|やすむ|🛌|つかれたので 休みます。|1|5|rest|to rest|つかれた ので やすみます。|I am tired, so I rest.
見|ケン|み(る)|見る|みる|👀|テレビを 見ます。|1|5|see; look|to see|テレビ を みます。|I watch TV.
出|シュツ|で(る)・だ(す)|出る|でる|🚪|へやから 出ます。|1|5|go out|to go out|へや から でます。|I go out of the room.
入|ニュウ|い(る)・はい(る)|入る|はいる|🛁|おふろに 入ります。|1|5|enter|to enter|おふろ に はいります。|I get in the bath.
早|ソウ・サッ|はや(い)|早い|はやい|⏰|あさ 早く おきます。|1|4|early; fast|early|あさ はやく おきます。|I get up early in the morning.
正|セイ・ショウ|ただ(しい)・まさ|正しい|ただしい|⭕|正しい こたえを えらびます。|1|4|correct; right|correct|ただしい こたえ を えらびます。|I choose the correct answer.
生|セイ・ショウ|い(きる)・う(まれる)・は(える)・なま|生まれる|うまれる|🐣|ひよこが 生まれました。|1|5|life; be born|to be born|ひよこ が うまれました。|A chick was born.
白|ハク・ビャク|しろ|白|しろ|⚪|白い くもです。|1|5|white|white|しろい くも です。|It is a white cloud.
青|セイ・ショウ|あお|青|あお|🔵|青い ふくを きます。|1|4|blue|blue|あおい ふく を きます。|I wear blue clothes.
赤|セキ・シャク|あか|赤|あか|🍎|赤い りんごです。|1|4|red|red|あかい りんご です。|It is a red apple.
空|クウ|そら・あ(く)・から|空|そら|🌤️|空が はれて います。|1|4|sky; empty|sky|そら が はれて います。|The sky is clear.
天|テン|あま・あめ|天の川|あまのがわ|🌌|よぞらに 天の川が 見えます。|1|5|heaven; sky|the Milky Way|よぞら に あまのがわ が みえます。|I can see the Milky Way in the night sky.
雨|ウ|あめ・あま|雨|あめ|☔|雨が ふって います。|1|5|rain|rain|あめ が ふって います。|It is raining.
気|キ・ケ|—|天気|てんき|⛅|きょうは よい 天気です。|1|5|spirit; air|weather|きょう は よい てんき です。|The weather is nice today.
夕|セキ|ゆう|夕やけ|ゆうやけ|🌇|夕やけが きれいです。|1|4|evening|sunset glow|ゆうやけ が きれい です。|The sunset is beautiful.
石|セキ・シャク|いし|石|いし|🪨|石を ひろいます。|1|3|stone|stone|いし を ひろいます。|I pick up a stone.
貝|—|かい|貝|かい|🐚|すなはまで 貝を ひろいます。|1|2|shellfish; shell|shell|すなはま で かい を ひろいます。|I pick up shells on the beach.
花|カ|はな|花|はな|🌷|花が さきました。|1|4|flower|flower|はな が さきました。|The flowers bloomed.
草|ソウ|くさ|草|くさ|🌿|草が のびて います。|1|3|grass|grass|くさ が のびて います。|The grass is growing.
竹|チク|たけ|竹|たけ|🎋|竹が まっすぐ のびて います。|1|2|bamboo|bamboo|たけ が まっすぐ のびて います。|The bamboo grows straight up.
林|リン|はやし|林|はやし|🌳🌳|林の 中を あるきます。|1|2|woods|woods|はやし の なか を あるきます。|I walk in the woods.
森|シン|もり|森|もり|🌲🌲🌲|森には 木が たくさん あります。|1|2|forest|forest|もり に は き が たくさん あります。|There are many trees in the forest.
犬|ケン|いぬ|犬|いぬ|🐕|犬が はしって います。|1|4|dog|dog|いぬ が はしって います。|A dog is running.
虫|チュウ|むし|虫|むし|🐛|虫を 見つけました。|1|2|insect; bug|insect|むし を みつけました。|I found an insect.
村|ソン|むら|村|むら|🏘️|村に いえが ならんで います。|1|2|village|village|むら に いえ が ならんで います。|Houses stand in a row in the village.
町|チョウ|まち|町|まち|🏙️|町を あるきます。|1|4|town|town|まち を あるきます。|I walk around the town.
音|オン・イン|おと・ね|音|おと|🔔|かねの 音が きこえます。|1|4|sound|sound|かね の おと が きこえます。|I can hear the sound of a bell.
学|ガク|まな(ぶ)|学ぶ|まなぶ|📚|かん字を 学びます。|1|5|learn; study|to learn|かんじ を まなびます。|I learn kanji.
校|コウ|—|学校|がっこう|🏫|学校へ いきます。|1|5|school|school|がっこう へ いきます。|I go to school.
先|セン|さき|先生|せんせい|🧑‍🏫|先生の はなしを ききます。|1|5|ahead; before|teacher|せんせい の はなし を ききます。|I listen to the teacher.
年|ネン|とし|一年生|いちねんせい|🎒|一年生に なりました。|1|5|year|first grader|いちねんせい に なりました。|I became a first grader.
字|ジ|あざ|字|じ|✍️|ていねいに 字を かきます。|1|4|letter; character|letter; character|ていねい に じ を かきます。|I write letters carefully.
文|ブン・モン|ふみ|文|ぶん|📝|文を かきます。|1|4|sentence; writing|sentence|ぶん を かきます。|I write a sentence.
本|ホン|もと|本|ほん|📕|本を よみます。|1|5|book; origin|book|ほん を よみます。|I read a book.
名|メイ・ミョウ|な|名まえ|なまえ|📛|名まえを かきます。|1|5|name|name|なまえ を かきます。|I write my name.
糸|シ|いと|糸|いと|🧵|はりに 糸を とおします。|1|2|thread|thread|はり に いと を とおします。|I put a thread through a needle.
車|シャ|くるま|車|くるま|🚗|車が はしって います。|1|5|car; vehicle|car|くるま が はしって います。|A car is running.
春|シュン|はる|春|はる|🌸|春に なると 花が さきます。|2|4|spring|spring|はる に なる と はな が さきます。|Flowers bloom when spring comes.
夏|カ・ゲ|なつ|夏|なつ|🌻|夏に 森で 虫を とります。|2|4|summer|summer|なつ に もり で むし を とります。|In summer, I catch insects in the forest.
秋|シュウ|あき|秋|あき|🍁|秋に なると はが 赤く なります。|2|4|autumn|autumn; fall|あき に なる と ^は が あかく なります。|Leaves turn red when autumn comes.
冬|トウ|ふゆ|冬|ふゆ|⛄|冬に 雪だるまを つくります。|2|4|winter|winter|ふゆ に ゆきだるま を つくります。|In winter, I make a snowman.
雪|セツ|ゆき|雪|ゆき|❄️|雪が ふって きました。|2|3|snow|snow|ゆき が ふって きました。|It has started to snow.
東|トウ|ひがし|東|ひがし|🌅|日は 東から のぼります。|2|5|east|east|ひ は ひがし から のぼります。|The sun rises in the east.
西|セイ・サイ|にし|西|にし|🌆|日は 西に しずみます。|2|5|west|west|ひ は にし に しずみます。|The sun sets in the west.
南|ナン|みなみ|南|みなみ|🏝️|南の しまへ いきます。|2|5|south|south|みなみ の しま へ いきます。|I go to a southern island.
北|ホク|きた|北|きた|🐻‍❄️|北の くには さむいです。|2|5|north|north|きた の くに は さむい です。|Northern countries are cold.
方|ホウ|かた|あるき方|あるきかた|🧭|正しい あるき方を ならいます。|2|4|direction; way|way of walking|ただしい あるきかた を ならいます。|I learn the right way to walk.
朝|チョウ|あさ|朝|あさ|🌄|朝 六じに おきます。|2|4|morning|morning|あさ ろくじ に おきます。|I get up at six in the morning.
昼|チュウ|ひる|昼|ひる|🕛|昼に きゅうしょくを たべます。|2|4|noon; daytime|noon|ひる に きゅうしょく を たべます。|I eat school lunch at noon.
夜|ヤ|よ・よる|夜|よる|🌃|夜は 早く ねます。|2|4|night|night|よる は はやく ねます。|I go to bed early at night.
午|ゴ|—|正午|しょうご|🕐|正午に 昼ごはんを たべます。|2|5|noon|noon|しょうご に ひるごはん を たべます。|I eat lunch at noon.
後|ゴ・コウ|のち・うし(ろ)・あと|後ろ|うしろ|🔙|先生の 後ろに ならびます。|2|5|after; behind|behind|せんせい の うしろ に ならびます。|I line up behind the teacher.
今|コン・キン|いま|今|いま|⌚|今 三じです。|2|5|now|now|いま さんじ です。|It is three o'clock now.
時|ジ|とき|三時|さんじ|🕒|三時に おやつを たべます。|2|5|time; o'clock|three o'clock|さんじ に おやつ を たべます。|I have a snack at three o'clock.
週|シュウ|—|今週|こんしゅう|🗓️|今週は いい 天気です。|2|4|week|this week|こんしゅう は いい てんき です。|The weather is nice this week.
曜|ヨウ|—|日曜日|にちようび|📅|日曜日に 森へ いきます。|2|4|day of the week|Sunday|にちようび に もり へ いきます。|I go to the forest on Sunday.
毎|マイ|—|毎日|まいにち|🔁|毎日 本を よみます。|2|5|every|every day|まいにち ほん を よみます。|I read a book every day.
雲|ウン|くも|雲|くも|☁️|白い 雲が うかんで います。|2|2|cloud|cloud|しろい くも が うかんで います。|White clouds are floating.
風|フウ・フ|かぜ・かざ|風|かぜ|🌬️|風が つよく ふいて います。|2|4|wind|wind|かぜ が つよく ふいて います。|The wind is blowing hard.
晴|セイ|は(れる)・は(らす)|晴れ|はれ|🌞|きょうは 晴れです。|2|3|clear weather|sunny|きょう は はれ です。|It is sunny today.
星|セイ・ショウ|ほし|星|ほし|⭐|空に 星が 見えます。|2|2|star|star|そら に ほし が みえます。|I can see stars in the sky.
光|コウ|ひか(る)・ひかり|光る|ひかる|✨|ほたるが 光って います。|2|3|light; shine|to shine|ほたる が ひかって います。|The fireflies are glowing.
父|フ|ちち|お父さん|おとうさん|👨|お父さんと 山に のぼります。|2|5|father|father|おとうさん と やま に のぼります。|I climb a mountain with my father.
母|ボ|はは|お母さん|おかあさん|👩|お母さんが りょうりを つくります。|2|5|mother|mother|おかあさん が りょうり を つくります。|My mother cooks.
兄|キョウ・ケイ|あに|お兄さん|おにいさん|🙋‍♂️|お兄さんと 学校へ いきます。|2|4|older brother|older brother|おにいさん と がっこう へ いきます。|I go to school with my older brother.
弟|ダイ・テイ・デ|おとうと|弟|おとうと|👶|弟と あそびます。|2|4|younger brother|younger brother|おとうと と あそびます。|I play with my younger brother.
姉|シ|あね|お姉さん|おねえさん|💁‍♀️|お姉さんが くつひもを むすんで くれます。|2|4|older sister|older sister|おねえさん が くつひも を むすんで くれます。|My older sister ties my shoelaces for me.
妹|マイ|いもうと|妹|いもうと|🎀|妹と 花を 見ます。|2|4|younger sister|younger sister|いもうと と はな を みます。|I look at flowers with my younger sister.
親|シン|おや・した(しい)|親子|おやこ|👨‍👧|とりの 親子が います。|2|4|parent|parent and child|とり の おやこ が います。|There is a parent bird with its baby.
友|ユウ|とも|友だち|ともだち|👭|友だちと あそびます。|2|5|friend|friend|ともだち と あそびます。|I play with my friends.
自|ジ・シ|みずか(ら)|自分|じぶん|🪞|自分で 名まえを かきます。|2|4|self|oneself|じぶん で なまえ を かきます。|I write my name by myself.
家|カ・ケ|いえ・や|家|いえ|🏠|家に かえります。|2|4|house; home|house; home|いえ に かえります。|I go home.
頭|トウ・ズ|あたま|頭|あたま|🧢|頭に ぼうしを かぶります。|2|3|head|head|あたま に ぼうし を かぶります。|I put a hat on my head.
顔|ガン|かお|顔|かお|😊|顔を あらいます。|2|3|face|face|かお を あらいます。|I wash my face.
首|シュ|くび|首|くび|🧣|首に マフラーを まきます。|2|3|neck|neck|くび に マフラー を まきます。|I wrap a scarf around my neck.
体|タイ|からだ|体|からだ|🤸|体を 大きく うごかします。|2|4|body|body|からだ を おおきく うごかします。|I move my body widely.
毛|モウ|け|毛|け|🐑|ひつじの 毛は やわらかいです。|2|2|hair; fur|wool; fur|ひつじ の け は やわらかい です。|Sheep's wool is soft.
牛|ギュウ|うし|牛|うし|🐄|牛が 草を たべて います。|2|4|cow|cow|うし が くさ を たべて います。|A cow is eating grass.
馬|バ|うま・ま|馬|うま|🐎|馬に のります。|2|3|horse|horse|うま に のります。|I ride a horse.
鳥|チョウ|とり|鳥|とり|🐦|鳥が 空を とんで います。|2|4|bird|bird|とり が そら を とんで います。|A bird is flying in the sky.
魚|ギョ|さかな・うお|魚|さかな|🐟|魚を つります。|2|4|fish|fish|さかな を つります。|I catch fish.
羽|ウ|は・はね|羽|はね|🪶|鳥の 羽は かるいです。|2|2|feather; wing|feather|とり の はね は かるい です。|Bird feathers are light.
米|ベイ・マイ|こめ|米|こめ|🍚|米を たいて ごはんに します。|2|3|rice|rice|こめ を たいて ごはん に します。|I cook rice.
麦|バク|むぎ|麦|むぎ|🥖|麦から パンを つくります。|2|2|wheat|wheat|むぎ から パン を つくります。|Bread is made from wheat.
肉|ニク|—|肉|にく|🍖|肉を やきます。|2|4|meat|meat|にく を やきます。|I grill meat.
茶|チャ・サ|—|お茶|おちゃ|🍵|あつい お茶を のみます。|2|4|tea|tea|あつい おちゃ を のみます。|I drink hot tea.
食|ショク|た(べる)・く(う)|食べる|たべる|🍽️|ごはんを 食べます。|2|5|eat; food|to eat|ごはん を たべます。|I eat a meal.
海|カイ|うみ|海|うみ|🌊|海で およぎます。|2|4|sea|sea|うみ で およぎます。|I swim in the sea.
池|チ|いけ|池|いけ|🦆|池に かめが います。|2|2|pond|pond|いけ に かめ が います。|There is a turtle in the pond.
谷|コク|たに|谷|たに|⛰️⛰️|山と 山の あいだを 谷と いいます。|2|2|valley|valley|やま と やま の あいだ を たに と いいます。|The low place between mountains is called a valley.
岩|ガン|いわ|岩|いわ|🪨🪨|大きな 岩が あります。|2|2|rock|rock|おおきな いわ が あります。|There is a big rock.
原|ゲン|はら|原っぱ|はらっぱ|🍀|原っぱで かけっこを します。|2|3|field; origin|open field|はらっぱ で かけっこ を します。|We run races in the field.
野|ヤ|の|野山|のやま|🌼|野山を あるきます。|2|4|field|fields and hills|のやま を あるきます。|I walk in the fields and hills.
里|リ|さと|里|さと|🛖|山の 里に すんで います。|2|2|village; hometown|village|やま の さと に すんで います。|I live in a mountain village.
地|チ・ジ|—|地めん|じめん|🌍|地めんに えを かきます。|2|4|ground; land|ground|じめん に え を かきます。|I draw a picture on the ground.
園|エン|その|ようち園|ようちえん|🧸|ようち園の 子と あそびます。|2|3|garden; park|kindergarten|ようちえん の こ と あそびます。|I play with kindergarten children.
公|コウ|おおやけ|公園|こうえん|🛝|公園で すべりだいを します。|2|4|public|park|こうえん で すべりだい を します。|I play on the slide in the park.
京|キョウ・ケイ|—|東京|とうきょう|🚄|東京は 大きな 町です。|2|4|capital|Tokyo|*とうきょう は おおきな まち です。|Tokyo is a big city.
市|シ|いち|市|し|🏢|たなべ市に すんで います。|2|3|city; market|city|*たなべし に すんで います。|I live in Tanabe City.
国|コク|くに|国|くに|🗾|せかいには たくさんの 国が あります。|2|5|country|country|せかい に は たくさん の くに が あります。|There are many countries in the world.
店|テン|みせ|店|みせ|🏪|店に やさいが ならんで います。|2|4|shop|shop|みせ に やさい が ならんで います。|Vegetables are lined up in the shop.
場|ジョウ|ば|場しょ|ばしょ|🎪|みんなが あつまる 場しょです。|2|4|place|place|みんな が あつまる ばしょ です。|This is a place where everyone gathers.
寺|ジ|てら|お寺|おてら|🛕|お寺の かねが なります。|2|2|temple|temple|おてら の かね が なります。|The temple bell rings.
社|シャ|やしろ|じん社|じんじゃ|⛩️|じん社に おまいりします。|2|4|shrine; company|shrine|じんじゃ に おまいり します。|I visit a shrine to pray.
門|モン|かど|門|もん|🏛️|門から 入ります。|2|2|gate|gate|もん から はいります。|I go in through the gate.
室|シツ|むろ|教室|きょうしつ|🪑|教室で べんきょうします。|2|4|room|classroom|きょうしつ で べんきょう します。|I study in the classroom.
戸|コ|と|戸|と|🔐|戸を しめます。|2|2|door|door|と を しめます。|I close the door.
教|キョウ|おし(える)・おそ(わる)|教える|おしえる|📖|先生が 字を 教えます。|2|4|teach|to teach|せんせい が じ を おしえます。|The teacher teaches letters.
科|カ|—|教科|きょうか|🔬|すきな 教科は 算数です。|2|3|subject|school subject|すきな きょうか は さんすう です。|My favorite subject is math.
算|サン|—|算数|さんすう|🧮|算数で 足し算を します。|2|2|calculate|math|さんすう で たしざん を します。|I do addition in math class.
数|スウ|かず・かぞ(える)|数える|かぞえる|🔢|ボールの 数を 数えます。|2|3|number; count|to count|ボール の かず を かぞえます。|I count the number of balls.
図|ズ・ト|はか(る)|地図|ちず|🗺️|地図で 学校を さがします。|2|4|drawing; map|map|ちず で がっこう を さがします。|I look for the school on a map.
言|ゲン・ゴン|い(う)・こと|言う|いう|🗣️|おれいを 言います。|2|4|say|to say|おれい を いいます。|I say thank you.
語|ゴ|かた(る)|国語|こくご|📜|国語の じかんに 手を あげます。|2|5|language; word|Japanese (school subject)|こくご の じかん に て を あげます。|I raise my hand in Japanese class.
読|ドク・トク|よ(む)|読む|よむ|👓|大きな こえで 本を 読みます。|2|5|read|to read|おおきな こえ で ほん を よみます。|I read a book in a loud voice.
書|ショ|か(く)|書く|かく|✏️|ノートに 字を 書きます。|2|5|write|to write|ノート に じ を かきます。|I write letters in my notebook.
話|ワ|はな(す)・はなし|話す|はなす|💬|先生と 話します。|2|5|talk; story|to talk|せんせい と はなします。|I talk with the teacher.
聞|ブン・モン|き(く)・き(こえる)|聞く|きく|📻|ラジオを 聞きます。|2|5|hear; listen|to listen|ラジオ を ききます。|I listen to the radio.
答|トウ|こた(える)・こた(え)|答える|こたえる|🙋|先生の しつもんに 答えます。|2|4|answer|to answer|せんせい の しつもん に こたえます。|I answer the teacher's question.
声|セイ|こえ・こわ|声|こえ|📣|大きな 声で よびます。|2|3|voice|voice|おおきな こえ で よびます。|I call out in a loud voice.
歌|カ|うた・うた(う)|歌|うた|🎵|みんなで 歌を 歌います。|2|4|song; sing|song|みんな で うた を うたいます。|We all sing a song together.
鳴|メイ|な(く)・な(る)|鳴く|なく|🐓|にわとりが 鳴いて います。|2|3|cry; ring|to crow; to cry|にわとり が ないて います。|The rooster is crowing.
画|ガ・カク|—|画用紙|がようし|🖼️|画用紙に 絵を かきます。|2|4|picture; stroke|drawing paper|がようし に え を かきます。|I draw a picture on drawing paper.
絵|カイ・エ|—|絵|え|🎨|ふでで 絵を かきます。|2|3|picture|picture|ふで で え を かきます。|I paint a picture with a brush.
紙|シ|かみ|紙|かみ|📄|紙を おります。|2|4|paper|paper|かみ を おります。|I fold paper.
線|セン|—|線|せん|📏|まっすぐな 線を ひきます。|2|2|line|line|まっすぐな せん を ひきます。|I draw a straight line.
点|テン|—|点|てん|🔘|紙に 小さな 点が たくさん あります。|2|3|dot; point|dot|かみ に ちいさな てん が たくさん あります。|There are many small dots on the paper.
走|ソウ|はし(る)|走る|はしる|🏃|校ていを 走ります。|2|4|run|to run|こうてい を はしります。|I run in the schoolyard.
歩|ホ・ブ|ある(く)・あゆ(む)|歩く|あるく|🚶|ゆっくり 歩きます。|2|4|walk|to walk|ゆっくり あるきます。|I walk slowly.
止|シ|と(まる)・と(める)|止まる|とまる|🛑|赤しんごうで 止まります。|2|4|stop|to stop|あかしんごう で とまります。|I stop at a red light.
行|コウ・ギョウ|い(く)・ゆ(く)・おこな(う)|行く|いく|➡️|学校へ 行きます。|2|5|go|to go|がっこう へ いきます。|I go to school.
来|ライ|く(る)・きた(る)・きた(す)|来る|くる|🚌|バスが 来ました。|2|5|come|to come|バス が きました。|The bus has come.
帰|キ|かえ(る)・かえ(す)|帰る|かえる|🏃🏠|学校から 帰ります。|2|4|return|to go home|がっこう から かえります。|I go home from school.
通|ツウ|とお(る)・とお(す)・かよ(う)|通る|とおる|🚸|車が 通ります。|2|4|pass through|to pass|くるま が とおります。|A car passes by.
遠|エン|とお(い)|遠い|とおい|🔭|山は ここから 遠いです。|2|3|far|far|やま は ここ から とおい です。|The mountain is far from here.
近|キン|ちか(い)|近い|ちかい|📍|花を 近くで 見ます。|2|4|near|near|はな を ちかく で みます。|I look at the flower up close.
道|ドウ|みち|道|みち|🛣️|まっすぐな 道が つづいて います。|2|4|road; way|road|まっすぐな みち が つづいて います。|A straight road goes on and on.
売|バイ|う(る)・う(れる)|売る|うる|🏷️|やおやさんが やさいを 売ります。|2|4|sell|to sell|やおやさん が やさい を うります。|The greengrocer sells vegetables.
買|バイ|か(う)|買う|かう|🛒|ノートを 買います。|2|4|buy|to buy|ノート を かいます。|I buy a notebook.
万|マン・バン|—|一万円|いちまんえん|🏦|ちょきんが 一万円に なりました。|2|5|ten thousand|10,000 yen|ちょきん が いちまんえん に なりました。|My savings reached 10,000 yen.
半|ハン|なか(ば)|半分|はんぶん|🌓|りんごを 半分に きります。|2|5|half|half|りんご を はんぶん に きります。|I cut an apple in half.
分|ブン・フン・ブ|わ(ける)・わ(かる)|分ける|わける|🍪|おかしを 分けます。|2|5|divide; minute|to divide; to share|おかし を わけます。|I share the sweets.
太|タイ・タ|ふと(い)|太い|ふとい|🪵|太い 木が あります。|2|3|fat; thick|thick|ふとい き が あります。|There is a thick tree.
少|ショウ|すく(ない)・すこ(し)|少し|すこし|🤏|コップに 水が 少し あります。|2|4|few; a little|a little|コップ に みず が すこし あります。|There is a little water in the cup.
多|タ|おお(い)|多い|おおい|💐|花が 多く さいて います。|2|4|many|many; a lot|はな が おおく さいて います。|Many flowers are blooming.
高|コウ|たか(い)|高い|たかい|🗼|高い とうを 見上げます。|2|5|high; tall|tall; high|たかい とう を みあげます。|I look up at a tall tower.
長|チョウ|なが(い)|長い|ながい|🐍|長い へびが います。|2|5|long|long|ながい へび が います。|There is a long snake.
強|キョウ・ゴウ|つよ(い)|強い|つよい|🦁|ライオンは 強いです。|2|4|strong|strong|ライオン は つよい です。|Lions are strong.
弱|ジャク|よわ(い)|弱い|よわい|🍃|弱い かぜに はっぱが ゆれます。|2|2|weak|weak|よわい かぜ に はっぱ が ゆれます。|The leaves sway in a gentle wind.
広|コウ|ひろ(い)|広い|ひろい|🏟️|校ていは 広いです。|2|4|wide|wide; large|こうてい は ひろい です。|The schoolyard is large.
細|サイ|ほそ(い)・こま(かい)|細い|ほそい|🪡|細い はりに 糸を とおします。|2|2|thin|thin|ほそい はり に いと を とおします。|I put a thread through a thin needle.
丸|ガン|まる・まる(い)|丸い|まるい|⚽|丸い ボールです。|2|2|round; circle|round|まるい ボール です。|It is a round ball.
思|シ|おも(う)|思う|おもう|💭|あしたは はれると 思います。|2|4|think|to think|あした は はれる と おもいます。|I think it will be sunny tomorrow.
考|コウ|かんが(える)|考える|かんがえる|🤔|こたえを 考えます。|2|4|consider|to think about|こたえ を かんがえます。|I think about the answer.
知|チ|し(る)|知る|しる|🤓|その こたえを 知って います！|2|4|know|to know|その こたえ を しって います！|I know the answer!
理|リ|—|理科|りか|🧪|理科で 虫を しらべます。|2|4|reason; logic|science (school subject)|りか で むし を しらべます。|I study insects in science class.
心|シン|こころ|心|こころ|❤️|やさしい 心を もって います。|2|4|heart; mind|heart|やさしい こころ を もって います。|I have a kind heart.
形|ケイ・ギョウ|かたち・かた|形|かたち|🔷|いろいろな 形の つみ木が あります。|2|3|shape|shape|いろいろな かたち の つみき が あります。|There are building blocks of many shapes.
角|カク|かど・つの|三角|さんかく|🔺|三角の おにぎりです。|2|2|corner; angle|triangle|さんかく の おにぎり です。|It is a triangle rice ball.
直|チョク・ジキ|ただ(ちに)・なお(す)|直す|なおす|🔧|こわれた おもちゃを 直します。|2|3|fix; straight|to fix|こわれた おもちゃ を なおします。|I fix a broken toy.
同|ドウ|おな(じ)|同じ|おなじ|👯|同じ 形の 石です。|2|4|same|same|おなじ かたち の いし です。|These stones are the same shape.
合|ゴウ・ガッ|あ(う)・あ(わせる)|合わせる|あわせる|🙏|ごはんの まえに 手を 合わせます。|2|3|fit; join|to put together|ごはん の まえ に て を あわせます。|I put my hands together before eating.
汽|キ|—|汽車|きしゃ|🚂|汽車が けむりを 出して 走ります。|2|1|steam|steam train|きしゃ が けむり を だして はしります。|The steam train runs, giving off smoke.
船|セン|ふね・ふな|船|ふね|🚢|船が うみを すすみます。|2|3|ship; boat|ship|ふね が うみ を すすみます。|A ship moves across the sea.
電|デン|—|電車|でんしゃ|🚃|電車が 走って います。|2|5|electricity|train|でんしゃ が はしって います。|A train is running.
工|コウ・ク|—|工作|こうさく|🔨|はこで 工作を します。|2|4|craft; work|crafts|はこ で こうさく を します。|I make crafts with boxes.
台|ダイ・タイ|—|一台|いちだい|🚙|車が 一台 とまって います。|2|4|stand; counter for machines|one (car)|くるま が いちだい とまって います。|One car is parked.
刀|トウ|かたな|刀|かたな|🗡️|むかしの 刀が かざって あります。|2|1|sword|sword|むかし の かたな が かざって あります。|An old sword is on display.
弓|キュウ|ゆみ|弓|ゆみ|🏹|弓で 矢を いります。|2|1|bow|bow|ゆみ で や を いります。|I shoot an arrow with a bow.
矢|シ|や|矢|や|➶|矢が まとに あたりました。|2|1|arrow|arrow|や が まと に あたりました。|The arrow hit the target.
引|イン|ひ(く)・ひ(ける)|引く|ひく|🪢|つなを 引きます。|2|3|pull|to pull|つな を ひきます。|I pull the rope.
切|セツ・サイ|き(る)・き(れる)|切る|きる|✂️|はさみで かみを 切ります。|2|4|cut|to cut|はさみ で かみ を きります。|I cut paper with scissors.
色|ショク・シキ|いろ|色|いろ|🌈|クレヨンには いろいろな 色が あります。|2|4|color|color|クレヨン に は いろいろな いろ が あります。|Crayons come in many colors.
黄|コウ・オウ|き・こ|黄色|きいろ|🟡|黄色い 花が さいて います。|2|2|yellow|yellow|きいろい はな が さいて います。|Yellow flowers are blooming.
黒|コク|くろ|黒|くろ|⚫|黒い ねこが います。|2|4|black|black|くろい ねこ が います。|There is a black cat.
明|メイ・ミョウ|あ(かり)・あか(るい)・あ(ける)・あき(らか)|明るい|あかるい|💡|へやが 明るく なりました。|2|4|bright|bright|へや が あかるく なりました。|The room became bright.
何|カ|なに・なん|何|なに|❓|はこの 中に 何が あるのかな。|2|5|what|what|はこ の なか に なに が ある の かな。|I wonder what is in the box.
前|ゼン|まえ|前|まえ|🔜|学校の 前に 大きな 木が あります。|2|5|front; before|front|がっこう の まえ に おおきな き が あります。|There is a big tree in front of the school.
外|ガイ・ゲ|そと・ほか・はず(す)|外|そと|⛹️|外で あそびます。|2|5|outside|outside|そと で あそびます。|I play outside.
内|ナイ・ダイ|うち|内がわ|うちがわ|🟢|円の 内がわに 入ります。|2|3|inside|inner side|えん の うちがわ に はいります。|I go inside the circle.
間|カン・ケン|あいだ・ま|間|あいだ|↔️|木と 木の 間を とおります。|2|5|between; space|between|き と き の あいだ を とおります。|I go between the trees.
番|バン|—|一番|いちばん|🥇|かけっこで 一番に なりました。|2|3|number; turn|first; number one|かけっこ で いちばん に なりました。|I came in first in the race.
新|シン|あたら(しい)・あら(た)・にい|新しい|あたらしい|🆕|新しい くつを はきます。|2|4|new|new|あたらしい くつ を はきます。|I put on new shoes.
古|コ|ふる(い)|古い|ふるい|🏚️|古い 本です。|2|4|old|old|ふるい ほん です。|It is an old book.
元|ゲン・ガン|もと|元気|げんき|😄|きょうも 元気です。|2|4|origin; beginning|healthy; cheerful|きょう も げんき です。|I am fine today, too.
当|トウ|あ(たる)・あ(てる)|当たる|あたる|🎯|ボールが まとに 当たりました。|2|3|hit; right|to hit|ボール が まと に あたりました。|The ball hit the target.
才|サイ|—|五才|ごさい|🎂|五才の たんじょう日です。|2|3|years old; talent|five years old|ごさい の たんじょうび です。|It is my fifth birthday.
作|サク・サ|つく(る)|作る|つくる|🧱|すなで 山を 作ります。|2|4|make|to make|すな で やま を つくります。|I make a mountain with sand.
組|ソ|く(む)・くみ|一組|いちくみ|👫|二年一組の みんなで しゃしんを とります。|2|3|group; class|Class 1|にねん いちくみ の みんな で しゃしん を とります。|All of Class 2-1 take a photo together.
会|カイ・エ|あ(う)|会う|あう|🤝|こうえんで ともだちに 会います。|2|4|meet|to meet|こうえん で ともだち に あいます。|I meet my friend at the park.
活|カツ|—|生活|せいかつ|🧹|早ね 早おきの 生活を します。|2|3|active; life|daily life|はやね はやおき の せいかつ を します。|I live a life of going to bed early and getting up early.
用|ヨウ|もち(いる)|用じ|ようじ|📌|先生に 用じが あります。|2|4|use; business|errand; something to do|せんせい に ようじ が あります。|I have something to tell the teacher.
楽|ガク・ラク|たの(しい)|楽しい|たのしい|🎉|えんそくは 楽しいです。|2|4|fun; music|fun|えんそく は たのしい です。|The school trip is fun.
回|カイ・エ|まわ(る)・まわ(す)|回る|まわる|🌀|こまが 回ります。|2|3|turn; times|to spin|こま が まわります。|The top spins.
計|ケイ|はか(る)・はか(らう)|時計|とけい|🕰️|時計を 見ます。|2|4|measure|clock; watch|とけい を みます。|I look at the clock.
交|コウ|まじ(わる)・ま(ぜる)|交番|こうばん|👮|交番に おまわりさんが います。|2|3|cross; mix|police box|こうばん に おまわりさん が います。|There is a police officer at the police box.
記|キ|しる(す)|日記|にっき|📔|夜に 日記を かきます。|2|3|record; write down|diary|よる に にっき を かきます。|I write in my diary at night.
身|シン|み|身長|しんちょう|📏|身長を はかります。|3|3|body; oneself|height (of a person)|しんちょう を はかります。|I measure my height.
鼻|ビ|はな|鼻|はな|🐘|ぞうの 鼻は 長いです。|3|2|nose|nose|ぞう の はな は ながい です。|An elephant's trunk is long.
歯|シ|は|歯|は|🦷|ねる 前に 歯を みがきます。|3|3|tooth|tooth|ねる まえ に ^は を みがきます。|I brush my teeth before bed.
血|ケツ|ち|血|ち|🩹|ころんで ひざから 血が 出ました。|3|2|blood|blood|ころんで ひざ から ち が でました。|I fell down and my knee bled.
皮|ヒ|かわ|皮|かわ|🍌|バナナの 皮を むきます。|3|2|skin; peel|peel; skin|バナナ の かわ を むきます。|I peel a banana.
医|イ|—|医者|いしゃ|🩺|医者に みて もらいます。|3|4|medicine; doctor|doctor|いしゃ に みて もらいます。|I see a doctor.
薬|ヤク|くすり|薬|くすり|💊|かぜの 薬を のみます。|3|3|medicine|medicine|かぜ の くすり を のみます。|I take cold medicine.
病|ビョウ・ヘイ|や(む)・やまい|病気|びょうき|🤒|病気で 学校を 休みました。|3|4|illness|illness|びょうき で がっこう を やすみました。|I was absent from school because I was sick.
院|イン|—|病院|びょういん|🏥|病院へ 行きます。|3|4|institution|hospital|びょういん へ いきます。|I go to the hospital.
局|キョク|—|薬局|やっきょく|🏪|薬局で 薬を もらいます。|3|3|office; bureau|pharmacy|やっきょく で くすり を もらいます。|I get medicine at the pharmacy.
屋|オク|や|本屋|ほんや|📚|本屋で 本を 買います。|3|4|shop; roof|bookstore|ほんや で ほん を かいます。|I buy a book at the bookstore.
庭|テイ|にわ|庭|にわ|🏡|庭で 花を そだてます。|3|3|garden; yard|garden; yard|にわ で はな を そだてます。|I grow flowers in the garden.
階|カイ|—|二階|にかい|🪜|かいだんで 二階へ 上がります。|3|2|floor; story|second floor|かいだん で にかい へ あがります。|I go up the stairs to the second floor.
庫|コ・ク|—|車庫|しゃこ|🅿️|車庫に 車を 入れます。|3|2|storehouse|garage|しゃこ に くるま を いれます。|I put the car in the garage.
箱|—|はこ|箱|はこ|🎁|箱に おもちゃを しまいます。|3|3|box|box|はこ に おもちゃ を しまいます。|I put my toys away in a box.
飲|イン|の(む)|飲む|のむ|🥤|コップで 水を 飲みます。|3|4|drink|to drink|コップ で みず を のみます。|I drink water from a cup.
湯|トウ|ゆ|お湯|おゆ|♨️|やかんで お湯を わかします。|3|2|hot water|hot water|やかん で おゆ を わかします。|I boil water in a kettle.
皿|—|さら|お皿|おさら|🍽️|お皿を ならべます。|3|2|plate; dish|plate|おさら を ならべます。|I set out the plates.
豆|トウ・ズ|まめ|豆|まめ|🫘|おにに 豆を まきます。|3|1|bean|bean|おに に まめ を まきます。|I throw beans at the ogre.
味|ミ|あじ・あじ(わう)|味見|あじみ|😋|カレーの 味見を します。|3|4|taste|tasting|カレー の あじみ を します。|I taste the curry.
植|ショク|う(える)・う(わる)|植える|うえる|🌱|花の なえを 植えます。|3|2|plant|to plant|はな の なえ を うえます。|I plant flower seedlings.
葉|ヨウ|は|葉っぱ|はっぱ|🍃|木の 葉っぱが 風に ゆれます。|3|3|leaf|leaf|き の はっぱ が かぜ に ゆれます。|The leaves of the tree sway in the wind.
根|コン|ね|根っこ|ねっこ|🫚|木の 根っこが 土の 中に 広がって います。|3|2|root|root|き の ねっこ が つち の なか に ひろがって います。|The tree's roots spread out in the soil.
緑|リョク・ロク|みどり|緑|みどり|🐸|緑の かえるが います。|3|2|green|green|みどり の かえる が います。|There is a green frog.
畑|—|はたけ・はた|畑|はたけ|🥬|畑で やさいを そだてます。|3|3|farm field|vegetable field|はたけ で やさい を そだてます。|I grow vegetables in the field.
湖|コ|みずうみ|湖|みずうみ|🛶|湖で ボートに のります。|3|2|lake|lake|みずうみ で ボート に のります。|I ride a boat on the lake.
港|コウ|みなと|港|みなと|⚓|港に 船が とまって います。|3|3|harbor; port|port|みなと に ふね が とまって います。|Ships are docked in the port.
岸|ガン|きし|川岸|かわぎし|🎣|川岸で つりを します。|3|2|shore; bank|riverbank|かわぎし で つり を します。|I fish on the riverbank.
波|ハ|なみ|波|なみ|🌊|海に 大きな 波が 来ました。|3|2|wave|wave|うみ に おおきな なみ が きました。|A big wave came in the sea.
島|トウ|しま|島|しま|🏖️|海に 小さな 島が 見えます。|3|2|island|island|うみ に ちいさな しま が みえます。|I can see a small island in the sea.
暑|ショ|あつ(い)|暑い|あつい|🥵|夏の 日は 暑いです。|3|1|hot (weather)|hot|なつ の ひ は あつい です。|Summer days are hot.
寒|カン|さむ(い)|寒い|さむい|🥶|冬の 朝は 寒いです。|3|3|cold (weather)|cold|ふゆ の あさ は さむい です。|Winter mornings are cold.
温|オン|あたた(か)・あたた(かい)|温かい|あたたかい|🍲|温かい スープです。|3|2|warm|warm|あたたかい スープ です。|It is warm soup.
氷|ヒョウ|こおり・ひ|氷|こおり|🧊|水が こおって 氷に なりました。|3|2|ice|ice|みず が こおって こおり に なりました。|The water froze and became ice.
陽|ヨウ|—|太陽|たいよう|🌞|太陽が 光って います。|3|3|sun; sunshine|the sun|たいよう が ひかって います。|The sun is shining.
悲|ヒ|かな(しい)・かな(しむ)|悲しい|かなしい|😢|ふうせんが とんで いって 悲しいです。|3|3|sad|sad|ふうせん が とんで いって かなしい です。|I am sad because my balloon flew away.
苦|ク|くる(しい)・にが(い)|苦い|にがい|😖|ピーマンは 苦いです。|3|3|bitter; suffering|bitter|ピーマン は にがい です。|Green peppers are bitter.
感|カン|—|感じる|かんじる|🌬️|ほおに 風を 感じます。|3|3|feel|to feel|ほお に かぜ を かんじます。|I feel the wind on my cheeks.
想|ソウ・ソ|—|想ぞう|そうぞう|💭|空を とぶ ことを 想ぞうします。|3|3|idea; imagine|imagination|そら を とぶ こと を そうぞう します。|I imagine flying in the sky.
意|イ|—|意見|いけん|🙋|手を あげて 意見を 言います。|3|4|mind; meaning|opinion|て を あげて いけん を いいます。|I raise my hand and give my opinion.
笛|テキ|ふえ|笛|ふえ|🪈|たて笛を ふきます。|3|1|flute; whistle|flute; whistle|たてぶえ を ふきます。|I play the recorder.
筆|ヒツ|ふで|筆|ふで|🖌️|筆に すみを つけます。|3|2|writing brush|brush|ふで に すみ を つけます。|I dip the brush in ink.
板|ハン・バン|いた|黒板|こくばん|🟩|黒板を きれいに します。|3|2|board|blackboard|こくばん を きれい に します。|I clean the blackboard.
帳|チョウ|—|手帳|てちょう|📒|手帳に よていを 書きます。|3|1|notebook|planner; notebook|てちょう に よてい を かきます。|I write my plans in my planner.
具|グ|—|道具|どうぐ|🧰|道具を はこに しまいます。|3|3|tool|tool|どうぐ を はこ に しまいます。|I put the tools away in a box.
昔|セキ・シャク|むかし|昔|むかし|🏯|昔の 人は きものを きて いました。|3|3|long ago|long ago|むかし の ひと は きもの を きて いました。|People long ago wore kimonos.
昭|ショウ|—|昭和|しょうわ|📻|昭和の ころの ラジオです。|3|1|bright; Showa era|Showa era|しょうわ の ころ の ラジオ です。|It is a radio from the Showa era.
期|キ・ゴ|—|学期|がっき|🎒|二学期が はじまりました。|3|3|period; term|school term|にがっき が はじまりました。|The second term has started.
秒|ビョウ|—|秒|びょう|⏱️|十秒 かぞえます。|3|2|second (of time)|second|じゅうびょう かぞえます。|I count for ten seconds.
代|ダイ・タイ|か(わる)・か(える)・よ・しろ|交代|こうたい|🔄|ブランコを 交代します。|3|4|replace; generation|taking turns|ブランコ を こうたい します。|We take turns on the swing.
号|ゴウ|—|しん号|しんごう|🚦|しん号が 青に なりました。|3|3|number; signal|traffic light|しんごう が あお に なりました。|The traffic light turned green.
倍|バイ|—|二倍|にばい|✖️|大きい ケーキは 小さい ケーキの 二倍です。|3|2|double; times|twice (as much)|おおきい ケーキ は ちいさい ケーキ の にばい です。|The big cake is twice the size of the small cake.
等|トウ|ひと(しい)|一等|いっとう|🥇|かけっこで 一等に なりました。|3|3|equal; class|first place|かけっこ で いっとう に なりました。|I won first place in the race.
丁|チョウ・テイ|—|ほう丁|ほうちょう|🔪|ほう丁で やさいを 切ります。|3|1|counter; block|kitchen knife|ほうちょう で やさい を きります。|I cut vegetables with a kitchen knife.
次|ジ・シ|つ(ぐ)・つぎ|次|つぎ|⏭️|次は わたしの 番です。|3|3|next|next|つぎ は わたし の ばん です。|Next is my turn.
横|オウ|よこ|横|よこ|↔️|犬の 横に ねこが います。|3|3|side; sideways|side|いぬ の よこ に ねこ が います。|There is a cat next to the dog.
央|オウ|—|中央|ちゅうおう|🎯|広場の 中央に 立ちます。|3|2|center|center|ひろば の ちゅうおう に たちます。|I stand in the center of the square.
両|リョウ|—|両手|りょうて|🙌|両手を 高く あげます。|3|3|both|both hands|りょうて を たかく あげます。|I raise both hands high.
向|コウ|む(く)・む(ける)・む(かう)・む(こう)|向く|むく|🫱|名前を よばれて 後ろを 向きます。|3|3|face; toward|to face; to turn|なまえ を よばれて うしろ を むきます。|I turn around when my name is called.
反|ハン・ホン・タン|そ(る)・そ(らす)|反対|はんたい|🙅|わたしは 反対です。|3|3|against; opposite|opposite; against|わたし は はんたい です。|I am against it.
起|キ|お(きる)・お(こす)|起きる|おきる|⏰|朝 七時に 起きます。|3|4|get up; wake|to get up|あさ しちじ に おきます。|I get up at seven in the morning.
始|シ|はじ(める)・はじ(まる)|始まる|はじまる|🎬|げきが 始まります。|3|4|begin|to begin|げき が はじまります。|The play begins.
終|シュウ|お(わる)・お(える)|終わる|おわる|🎭|げきが 終わりました。|3|4|end|to end|げき が おわりました。|The play has ended.
発|ハツ・ホツ|—|出発|しゅっぱつ|🚆|電車が 出発します。|3|4|start; depart|departure|でんしゃ が しゅっぱつ します。|The train departs.
着|チャク・ジャク|き(る)・つ(く)・き(せる)・つ(ける)|着る|きる|🧥|コートを 着ます。|3|4|wear; arrive|to wear|コート を きます。|I put on a coat.
持|ジ|も(つ)|持つ|もつ|👜|かばんを 持ちます。|3|4|hold; have|to hold; to carry|かばん を もちます。|I carry my bag.
取|シュ|と(る)|取る|とる|📗|たなの 本を 取ります。|3|3|take|to take|たな の ほん を とります。|I take a book from the shelf.
拾|シュウ・ジュウ|ひろ(う)|拾う|ひろう|🍂|おちばを 拾います。|3|2|pick up|to pick up|おちば を ひろいます。|I pick up fallen leaves.
受|ジュ|う(ける)・う(かる)|受ける|うける|🧤|ボールを 受けます。|3|3|receive|to receive; to catch|ボール を うけます。|I catch the ball.
指|シ|ゆび・さ(す)|指|ゆび|💍|指に ゆびわを はめます。|3|3|finger; point|finger|ゆび に ゆびわ を はめます。|I put a ring on my finger.
送|ソウ|おく(る)|送る|おくる|📮|手紙を 送ります。|3|4|send|to send|てがみ を おくります。|I send a letter.
返|ヘン|かえ(す)・かえ(る)|返す|かえす|📘|かりた 本を 返します。|3|3|return|to return; to give back|かりた ほん を かえします。|I return the book I borrowed.
追|ツイ|お(う)|追う|おう|🐾|犬が ねこを 追いかけます。|3|3|chase|to chase|いぬ が ねこ を おいかけます。|A dog chases a cat.
進|シン|すす(む)・すす(める)|進む|すすむ|➡️|一歩 前に 進みます。|3|3|advance|to go forward|いっぽ まえ に すすみます。|I take one step forward.
落|ラク|お(ちる)・お(とす)|落ちる|おちる|🍎|木から りんごが 落ちます。|3|3|fall; drop|to fall|き から りんご が おちます。|An apple falls from the tree.
投|トウ|な(げる)|投げる|なげる|🤾|ボールを 投げます。|3|3|throw|to throw|ボール を なげます。|I throw a ball.
打|ダ|う(つ)|打つ|うつ|🏏|バットで ボールを 打ちます。|3|3|hit|to hit|バット で ボール を うちます。|I hit the ball with a bat.
勝|ショウ|か(つ)・まさ(る)|勝つ|かつ|🏆|しあいに 勝ちました。|3|3|win|to win|しあい に かちました。|We won the game.
負|フ|ま(ける)・お(う)|負ける|まける|😞|しあいに 負けて くやしいです。|3|3|lose|to lose|しあい に まけて くやしい です。|We lost the game and I am frustrated.
球|キュウ|たま|野球|やきゅう|⚾|野球を します。|3|3|ball; sphere|baseball|やきゅう を します。|I play baseball.
運|ウン|はこ(ぶ)|運ぶ|はこぶ|🪑|二人で つくえを 運びます。|3|4|carry; luck|to carry|ふたり で つくえ を はこびます。|Two people carry a desk together.
動|ドウ|うご(く)・うご(かす)|動く|うごく|🤸|体を 大きく 動かします。|3|4|move|to move|からだ を おおきく うごかします。|I move my body widely.
練|レン|ね(る)|練習|れんしゅう|🎹|ピアノを 練習します。|3|2|practice; train|practice|ピアノ を れんしゅう します。|I practice the piano.
習|シュウ|なら(う)|習う|ならう|🧮|そろばんを 習います。|3|4|learn|to learn|そろばん を ならいます。|I learn the abacus.
泳|エイ|およ(ぐ)|泳ぐ|およぐ|🏊|プールで 泳ぎます。|3|3|swim|to swim|プール で およぎます。|I swim in the pool.
勉|ベン|—|勉強|べんきょう|✏️|つくえで 勉強します。|3|4|effort; study|study|つくえ で べんきょう します。|I study at my desk.
漢|カン|—|漢字|かんじ|🈶|漢字の 書きじゅんを 体で おぼえます。|3|4|Chinese (Han)|kanji|かんじ の かきじゅん を からだ で おぼえます。|I learn kanji stroke order with my body.
詩|シ|—|詩|し|📜|みんなの 前で 詩を 読みます。|3|1|poem|poem|みんな の まえ で し を よみます。|I read a poem in front of everyone.
章|ショウ|—|文章|ぶんしょう|📝|作文の 文章を 書きます。|3|2|chapter; badge|writing; text|さくぶん の ぶんしょう を かきます。|I write the text of my essay.
題|ダイ|—|宿題|しゅくだい|📓|いえで 宿題を します。|3|4|title; topic|homework|いえ で しゅくだい を します。|I do my homework at home.
委|イ|ゆだ(ねる)|委員|いいん|🎖️|図書委員に なりました。|3|2|entrust|committee member|としょいいん に なりました。|I became a library committee member.
員|イン|—|店員|てんいん|🧑‍💼|店員さんに 道を 聞きます。|3|4|member|store clerk|てんいんさん に みち を ききます。|I ask a store clerk for directions.
級|キュウ|—|学級|がっきゅう|🏫|学級で 話し合いを します。|3|1|class; grade|class|がっきゅう で はなしあい を します。|We have a discussion in class.
童|ドウ|わらべ|童話|どうわ|📕|童話を 読みます。|3|2|child|children's story|どうわ を よみます。|I read a children's story.
第|ダイ|—|第一回|だいいっかい|🎌|第一回の 大会です。|3|1|number (ordinal)|the first (time)|だいいっかい の たいかい です。|It is the first tournament.
君|クン|きみ|君|きみ|🧑‍🤝‍🧑|君と ぼくは 友だちです。|3|3|you (to a friend)|you|きみ と ぼく は ともだち です。|You and I are friends.
者|シャ|もの|人気者|にんきもの|🌟|クラスの 人気者です。|3|4|person|popular person|クラス の にんきもの です。|He is the most popular person in the class.
主|シュ・ス|ぬし・おも|主人公|しゅじんこう|🦸|この 本の 主人公は 男の子です。|3|4|main; master|main character|この ほん の しゅじんこう は おとこのこ です。|The main character of this book is a boy.
他|タ|ほか|他|ほか|👥|他の 人にも 聞いて みます。|3|3|other|other|ほか の ひと に も きいて みます。|I will ask other people too.
族|ゾク|—|家族|かぞく|👨‍👩‍👧|家族で 出かけます。|3|4|family; tribe|family|かぞく で でかけます。|My family goes out together.
仕|シ・ジ|つか(える)|仕事|しごと|💼|父は 朝から 仕事に 行きます。|3|4|serve; do|work; job|ちち は あさ から しごと に いきます。|My father goes to work in the morning.
事|ジ・ズ|こと|火事|かじ|🚒|火事を しょうぼう車が けします。|3|4|thing; matter|fire (disaster)|かじ を しょうぼうしゃ が けします。|A fire engine puts out the fire.
使|シ|つか(う)|使う|つかう|✂️|はさみを 使って 紙を 切ります。|3|4|use|to use|はさみ を つかって かみ を きります。|I use scissors to cut paper.
係|ケイ|かか(る)・かかり|係|かかり|🐠|いきもの係が 金魚に えさを あげます。|3|3|in charge|person in charge|いきものがかり が きんぎょ に えさ を あげます。|The pet monitor feeds the goldfish.
役|ヤク・エキ|—|役|やく|👑|げきで 王さまの 役を します。|3|3|role; duty|role|げき で おうさま の やく を します。|I play the role of the king in the play.
住|ジュウ|す(む)・す(まう)|住む|すむ|🏘️|この 町に 住んで います。|3|4|live; reside|to live|この まち に すんで います。|I live in this town.
所|ショ|ところ|台所|だいどころ|🍳|母が 台所で りょうりを します。|3|3|place|kitchen|はは が だいどころ で りょうり を します。|My mother cooks in the kitchen.
宿|シュク|やど・やど(る)|宿|やど|🏨|旅行で 宿に とまります。|3|3|inn; lodging|inn|りょこう で やど に とまります。|We stay at an inn on our trip.
旅|リョ|たび|旅|たび|🧳|かぞくで 旅に 出ます。|3|4|trip; travel|trip|かぞく で たび に でます。|My family goes on a trip.
客|キャク・カク|—|お客さん|おきゃくさん|🛎️|お客さんが 来ました。|3|3|guest; customer|guest|おきゃくさん が きました。|A guest has come.
乗|ジョウ|の(る)・の(せる)|乗る|のる|🚌|バスに 乗ります。|3|3|ride|to ride|バス に のります。|I get on the bus.
駅|エキ|—|駅|えき|🚉|駅で 電車を まちます。|3|4|station|station|えき で でんしゃ を まちます。|I wait for the train at the station.
鉄|テツ|—|鉄ぼう|てつぼう|🔩|鉄ぼうで さか上がりを します。|3|2|iron|horizontal bar|てつぼう で さかあがり を します。|I do a pullover on the horizontal bar.
転|テン|ころ(がる)・ころ(げる)・ころ(がす)・ころ(ぶ)|自転車|じてんしゃ|🚲|自転車に 乗ります。|3|4|roll; turn over|bicycle|じてんしゃ に のります。|I ride a bicycle.
速|ソク|はや(い)・すみ(やか)|速い|はやい|🐆|チーターは 走るのが 速いです。|3|3|fast; speed|fast|チーター は はしる の が はやい です。|Cheetahs run fast.
安|アン|やす(い)|安心|あんしん|😌|母と いっしょなので 安心です。|3|4|safe; cheap|relief; feeling safe|はは と いっしょ な ので あんしん です。|I feel safe because I am with my mother.
全|ゼン|まった(く)・すべ(て)|全部|ぜんぶ|🍱|きゅう食を 全部 食べました。|3|3|all; whole|all|きゅうしょく を ぜんぶ たべました。|I ate all of my school lunch.
守|シュ・ス|まも(る)・も(り)|守る|まもる|🛡️|兄が 小さい 弟を 守ります。|3|3|protect|to protect|あに が ちいさい おとうと を まもります。|The older brother protects his little brother.
助|ジョ|たす(ける)・たす(かる)・すけ|助ける|たすける|🤝|ころんだ 友だちを 助けます。|3|3|help|to help|ころんだ ともだち を たすけます。|I help my friend who fell down.
急|キュウ|いそ(ぐ)|急ぐ|いそぐ|🏃|学校へ 急ぎます。|3|4|hurry; sudden|to hurry|がっこう へ いそぎます。|I hurry to school.
流|リュウ・ル|なが(れる)・なが(す)|流れる|ながれる|⛵|ささぶねが 川を 流れます。|3|3|flow|to flow; to float|ささぶね が かわ を ながれます。|A bamboo-leaf boat floats down the river.
注|チュウ|そそ(ぐ)|注ぐ|そそぐ|🫖|コップに お茶を 注ぎます。|3|4|pour; attention|to pour|コップ に おちゃ を そそぎます。|I pour tea into a cup.
油|ユ|あぶら|油|あぶら|🫗|フライパンに 油を 入れます。|3|2|oil|oil|フライパン に あぶら を いれます。|I put oil in the frying pan.
消|ショウ|き(える)・け(す)|消す|けす|🕯️|ろうそくの 火を 消します。|3|3|erase; put out|to put out|ろうそく の ひ を けします。|I blow out the candle.
炭|タン|すみ|炭|すみ|⚫|炭で 肉を やきます。|3|2|charcoal|charcoal|すみ で にく を やきます。|I grill meat over charcoal.
重|ジュウ・チョウ|おも(い)・かさ(ねる)・え|重い|おもい|🏋️|この にもつは 重いです。|3|4|heavy|heavy|この にもつ は おもい です。|This bag is heavy.
軽|ケイ|かる(い)|軽い|かるい|🪶|鳥の 羽は 軽いです。|3|2|light (weight)|light|とり の はね は かるい です。|Bird feathers are light.
深|シン|ふか(い)|深い|ふかい|🤿|この 海は 深いです。|3|3|deep|deep|この うみ は ふかい です。|This sea is deep.
短|タン|みじか(い)|短い|みじかい|🖍️|えんぴつが 短く なりました。|3|2|short|short|えんぴつ が みじかく なりました。|My pencil has become short.
暗|アン|くら(い)|暗い|くらい|🔦|夜の 道は 暗いです。|3|3|dark|dark|よる の みち は くらい です。|The road is dark at night.
宮|キュウ・グウ・ク|みや|お宮|おみや|🏯|お宮に おまいりします。|3|1|shrine; palace|shrine|おみや に おまいり します。|I visit a shrine to pray.
神|シン・ジン|かみ・かん・こう|神さま|かみさま|🙏|神さまに おねがいを します。|3|3|god; spirit|god|かみさま に おねがい を します。|I make a wish to the gods.
祭|サイ|まつ(る)・まつ(り)|祭り|まつり|🏮|夏祭りに 行きます。|3|2|festival|festival|なつまつり に いきます。|I go to a summer festival.
式|シキ|—|入学式|にゅうがくしき|🎓|入学式で 名前を よばれます。|3|3|ceremony; style|entrance ceremony|にゅうがくしき で なまえ を よばれます。|My name is called at the entrance ceremony.
酒|シュ|さけ・さか|お酒|おさけ|🍶|神さまに お酒を そなえます。|3|3|sake; alcohol|sake (rice wine)|かみさま に おさけ を そなえます。|We offer sake to the gods.
都|ト・ツ|みやこ|東京都|とうきょうと|🗼|東京都に 行きます。|3|3|capital; metropolis|Tokyo (Metropolis)|*とうきょうと に いきます。|I go to Tokyo.
県|ケン|—|和歌山県|わかやまけん|🍊|和歌山県は みかんが ゆうめいです。|3|2|prefecture|Wakayama Prefecture|*わかやまけん は みかん が ゆうめい です。|Wakayama Prefecture is famous for mandarin oranges.
区|ク|—|地区|ちく|🏢|地区の 子ども会に 出ます。|3|2|ward; district|district|ちく の こどもかい に でます。|I join the children's club in my district.
州|シュウ|す|九州|きゅうしゅう|🌋|九州には 火山が あります。|3|2|state; province|Kyushu|*きゅうしゅう に は かざん が あります。|There are volcanoes in Kyushu.
部|ブ|—|部屋|へや|🛏️|部屋を かたづけます。|3|3|part; section|room|へや を かたづけます。|I clean up my room.
銀|ギン|—|銀色|ぎんいろ|🥄|銀色の スプーンです。|3|4|silver|silver (color)|ぎんいろ の スプーン です。|It is a silver spoon.
商|ショウ|あきな(う)|商店がい|しょうてんがい|🏬|商店がいで 買い物を します。|3|3|trade; business|shopping street|しょうてんがい で かいもの を します。|I go shopping on the shopping street.
品|ヒン|しな|品物|しなもの|🛍️|お店に 品物が ならんで います。|3|4|goods; article|goods|おみせ に しなもの が ならんで います。|Goods are lined up in the shop.
物|ブツ・モツ|もの|生き物|いきもの|🐞|森には いろいろな 生き物が います。|3|4|thing|living thing|もり に は いろいろな いきもの が います。|There are many kinds of living things in the forest.
配|ハイ|くば(る)|配る|くばる|📰|プリントを 配ります。|3|3|distribute|to hand out|プリント を くばります。|I hand out the worksheets.
研|ケン|と(ぐ)|研究|けんきゅう|🔬|けんびきょうで 研究します。|3|4|polish; study|research|けんびきょう で けんきゅう します。|I do research with a microscope.
究|キュウ|きわ(める)|自由研究|じゆうけんきゅう|🌺|夏休みに 自由研究を します。|3|4|research|independent research|なつやすみ に じゆうけんきゅう を します。|I do a free research project during summer vacation.
調|チョウ|しら(べる)・ととの(う)・ととの(える)|調べる|しらべる|🔍|図かんで 虫を 調べます。|3|3|investigate; tune|to look up; to check|ずかん で むし を しらべます。|I look up insects in a picture book.
実|ジツ|み・みの(る)|実|み|🍒|木に 赤い 実が なりました。|3|3|fruit; truth|fruit; berry|き に あかい み が なりました。|Red berries have grown on the tree.
表|ヒョウ|おもて・あらわ(す)・あらわ(れる)|発表|はっぴょう|🎤|みんなの 前で 発表します。|3|3|surface; express|presentation|みんな の まえ で はっぴょう します。|I give a presentation in front of everyone.
写|シャ|うつ(す)・うつ(る)|写真|しゃしん|📷|カメラで かぞくの 写真を とります。|3|4|copy; photograph|photograph|カメラ で かぞく の しゃしん を とります。|I take a photo of my family with a camera.
真|シン|ま|真ん中|まんなか|🏹|まとの 真ん中に 当たりました。|3|4|true; real|the very center|まと の まんなか に あたりました。|It hit the very center of the target.
曲|キョク|ま(がる)・ま(げる)|曲がる|まがる|↪️|かどを 右に 曲がります。|3|3|bend; song|to turn|かど を みぎ に まがります。|I turn right at the corner.
美|ビ|うつく(しい)|美しい|うつくしい|🌈|空に 美しい にじが 出ました。|3|3|beautiful|beautiful|そら に うつくしい にじ が でました。|A beautiful rainbow appeared in the sky.
館|カン|やかた|図書館|としょかん|🏛️|図書館で 本を かります。|3|4|building; hall|library|としょかん で ほん を かります。|I borrow books at the library.
世|セイ・セ|よ|世界|せかい|🌍|世界には 多くの 国が あります。|3|4|world; generation|world|せかい に は おおく の くに が あります。|There are many countries in the world.
界|カイ|—|世界地図|せかいちず|🗺️|世界地図を 広げます。|3|4|world; boundary|world map|せかいちず を ひろげます。|I spread out a world map.
平|ヘイ・ビョウ|たい(ら)・ひら|平ら|たいら|🏞️|平らで 広い 野原です。|3|3|flat; peace|flat|たいら で ひろい のはら です。|It is a flat, wide field.
和|ワ・オ|やわ(らぐ)・なご(む)|平和|へいわ|🕊️|世界が 平和で ありますように。|3|3|peace; Japan|peace|せかい が へいわ で あります ように。|May the world be at peace.
洋|ヨウ|—|太平洋|たいへいよう|🐋|太平洋は 大きな 海です。|3|4|ocean; Western|the Pacific Ocean|*たいへいよう は おおきな うみ です。|The Pacific Ocean is a huge ocean.
農|ノウ|—|農家|のうか|👨‍🌾|農家の 人が 米を 作ります。|3|2|farming|farmer; farmhouse|のうか の ひと が こめ を つくります。|Farmers grow rice.
業|ギョウ・ゴウ|わざ|作業|さぎょう|🧑‍🔧|はたけで 作業を します。|3|4|work; business|work|はたけ で さぎょう を します。|I work in the field.
育|イク|そだ(つ)・そだ(てる)・はぐく(む)|育てる|そだてる|🍅|トマトを 育てます。|3|3|raise; grow|to raise; to grow|トマト を そだてます。|I grow tomatoes.
羊|ヨウ|ひつじ|羊|ひつじ|🐑|まき場に 羊が います。|3|1|sheep|sheep|まきば に ひつじ が います。|There are sheep on the farm.
荷|カ|に|荷物|にもつ|🚚|トラックに 荷物を つみます。|3|2|load; baggage|luggage|トラック に にもつ を つみます。|We load luggage onto the truck.
遊|ユウ・ユ|あそ(ぶ)|遊ぶ|あそぶ|🛝|公園で 遊びます。|3|3|play|to play|こうえん で あそびます。|I play in the park.
放|ホウ|はな(す)・はな(つ)・はな(れる)・ほう(る)|放す|はなす|🐟|つった 魚を 川に 放します。|3|3|release|to release|つった さかな を かわ に はなします。|I release the fish I caught back into the river.
開|カイ|ひら(く)・ひら(ける)・あ(く)・あ(ける)|開ける|あける|🪟|まどを 開けます。|3|4|open|to open|まど を あけます。|I open the window.
待|タイ|ま(つ)|待つ|まつ|⏳|バスを 待ちます。|3|4|wait|to wait|バス を まちます。|I wait for the bus.
去|キョ・コ|さ(る)|去年|きょねん|📅|去年の 夏は 海で 遊びました。|3|4|leave; past|last year|きょねん の なつ は うみ で あそびました。|Last summer I played at the beach.
坂|ハン|さか|坂道|さかみち|🚵|じてん車で 坂道を 上ります。|3|2|slope|slope; hill road|じてんしゃ で さかみち を のぼります。|I ride my bicycle up the hill.
橋|キョウ|はし|橋|はし|🌉|川に かかった 橋を わたります。|3|2|bridge|bridge|かわ に かかった はし を わたります。|I cross the bridge over the river.
路|ロ|じ|道路|どうろ|🛣️|道路を わたる ときは 気を つけます。|3|3|road; path|road|どうろ を わたる とき は き を つけます。|I am careful when I cross the road.
登|トウ・ト|のぼ(る)|山登り|やまのぼり|🧗|日曜日に 山登りを します。|3|3|climb|mountain climbing|にちようび に やまのぼり を します。|I go mountain climbing on Sunday.
柱|チュウ|はしら|電柱|でんちゅう|🪵|道に 電柱が 立って います。|3|2|pillar; pole|utility pole|みち に でんちゅう が たって います。|Utility poles stand along the road.
問|モン|と(う)・と(い)・とん|問題|もんだい|❓|算数の 問題を ときます。|3|4|question|problem; question|さんすう の もんだい を ときます。|I solve math problems.
談|ダン|—|相談|そうだん|🗣️|先生に 相談します。|3|3|talk|talking something over|せんせい に そうだん します。|I talk it over with my teacher.
申|シン|もう(す)|申す|もうす|🙇|はじめまして。山田と 申します。|3|3|say (polite)|to be called (polite)|はじめまして。 *やまだ と もうします。|Nice to meet you. My name is Yamada.
相|ソウ・ショウ|あい|相手|あいて|🤼|すもうの 相手です。|3|3|mutual; partner|opponent; partner|すもう の あいて です。|This is my sumo opponent.
対|タイ・ツイ|—|対決|たいけつ|⚔️|赤組と 白組で 対決します。|3|3|versus; opposite|showdown; match|あかぐみ と しろぐみ で たいけつ します。|The red team and the white team compete.
決|ケツ|き(める)・き(まる)|決める|きめる|🎨|すきな 色を 決めます。|3|3|decide|to decide|すきな いろ を きめます。|I decide on my favorite color.
定|テイ・ジョウ|さだ(める)・さだ(まる)|予定|よてい|🗓️|あしたの 予定を たてます。|3|3|fix; decide|plan; schedule|あした の よてい を たてます。|I make plans for tomorrow.
予|ヨ|—|天気予ほう|てんきよほう|📺|天気予ほうを 見ます。|3|3|beforehand|weather forecast|てんきよほう を みます。|I watch the weather forecast.
由|ユ・ユウ・ユイ|よし|自由|じゆう|🦋|鳥が 自由に 空を とびます。|3|3|reason; cause|freedom|とり が じゆう に そら を とびます。|Birds fly freely in the sky.
有|ユウ・ウ|あ(る)|有名|ゆうめい|⭐|この 店は 有名です。|3|4|have; exist|famous|この みせ は ゆうめい です。|This shop is famous.
整|セイ|ととの(える)・ととの(う)|整える|ととのえる|🧹|つくえの 上を 整えます。|3|1|arrange; tidy|to tidy up|つくえ の うえ を ととのえます。|I tidy up the top of my desk.
列|レツ|—|列|れつ|🚶|一列に ならびます。|3|3|line; row|line; row|いちれつ に ならびます。|We line up in a single line.
集|シュウ|あつ(まる)・あつ(める)・つど(う)|集める|あつめる|🌰|どんぐりを 集めます。|3|4|gather|to collect|どんぐり を あつめます。|I collect acorns.
礼|レイ・ライ|—|お礼|おれい|💐|おじぎを して お礼を 言います。|3|3|thanks; bow|thanks|おじぎ を して おれい を いいます。|I bow and say thank you.
度|ド・ト・タク|たび|温度|おんど|🌡️|温度を はかります。|3|4|degree; times|temperature|おんど を はかります。|I measure the temperature.
幸|コウ|さいわ(い)・さち・しあわ(せ)|幸せ|しあわせ|😊|かぞくと いっしょで 幸せです。|3|3|happiness|happy|かぞく と いっしょ で しあわせ です。|I am happy to be with my family.
福|フク|—|福ぶくろ|ふくぶくろ|🧧|お正月に 福ぶくろを 買います。|3|3|good fortune|lucky bag|おしょうがつ に ふくぶくろ を かいます。|I buy a lucky bag at New Year's.
命|メイ・ミョウ|いのち|命|いのち|💓|命を 大切に します。|3|3|life|life|いのち を たいせつ に します。|We treasure life.
息|ソク|いき|息|いき|🎈|ふうせんに 息を ふきこみます。|3|3|breath|breath|ふうせん に いき を ふきこみます。|I blow my breath into a balloon.
死|シ|し(ぬ)|死ぬ|しぬ|🪦|かって いた 金魚が 死んで しまいました。|3|4|death; die|to die|かって いた きんぎょ が しんで しまいました。|My pet goldfish died.
服|フク|—|服|ふく|👕|新しい 服を きます。|3|4|clothes|clothes|あたらしい ふく を きます。|I put on new clothes.
面|メン|おも・おもて・つら|お面|おめん|👺|おまつりで お面を 買いました。|3|3|face; mask|mask|おまつり で おめん を かいました。|I bought a mask at the festival.
化|カ・ケ|ば(ける)・ば(かす)|お化け|おばけ|👻|お化けやしきは こわいです。|3|3|change; disguise|ghost|おばけやしき は こわい です。|The haunted house is scary.
様|ヨウ|さま|おひめ様|おひめさま|👸|おひめ様が ダンスを します。|3|3|Mr./Ms.; manner|princess|おひめさま が ダンス を します。|The princess dances.
悪|アク・オ|わる(い)|悪者|わるもの|😈|ものがたりに 悪者が 出て きます。|3|4|bad; evil|bad guy|ものがたり に わるもの が でて きます。|A bad guy appears in the story.
茨|—|いばら|茨城県|いばらきけん|🥜|茨城県は 東京の 北東に あります。|4|1|thorn|Ibaraki Prefecture|*いばらきけん は *とうきょう の ほくとう に あります。|Ibaraki Prefecture is northeast of Tokyo.
城|ジョウ|しろ|宮城県|みやぎけん|🏯|宮城県は 東北の 太平洋がわに あります。|4|2|castle|Miyagi Prefecture|*みやぎけん は *とうほく の *たいへいようがわ に あります。|Miyagi Prefecture is on the Pacific side of the Tohoku region.
栃|—|とち|栃木県|とちぎけん|🍓|栃木県は いちごづくりが さかんです。|4|1|horse chestnut|Tochigi Prefecture|*とちぎけん は いちごづくり が さかん です。|Tochigi Prefecture grows a lot of strawberries.
群|グン|む(れる)・む(れ)・むら|群馬県|ぐんまけん|🐎|群馬県には 海が ありません。|4|2|group; flock|Gunma Prefecture|*ぐんまけん に は うみ が ありません。|Gunma Prefecture has no sea.
埼|—|さい|埼玉県|さいたまけん|🌳|埼玉県は 東京の 北に あります。|4|1|cape|Saitama Prefecture|*さいたまけん は *とうきょう の きた に あります。|Saitama Prefecture is north of Tokyo.
潟|—|かた|新潟県|にいがたけん|🌾|新潟県は 米づくりが さかんです。|4|1|lagoon|Niigata Prefecture|*にいがたけん は こめづくり が さかん です。|Niigata Prefecture grows a lot of rice.
富|フ・フウ|と(む)・とみ|富山県|とやまけん|🏔️|富山県は 日本海に 面して います。|4|3|wealth; rich|Toyama Prefecture|*とやまけん は *にほんかい に めんして います。|Toyama Prefecture faces the Sea of Japan.
井|セイ・ショウ|い|福井県|ふくいけん|🦖|福井県では きょうりゅうの 化石が 見つかります。|4|1|well (for water)|Fukui Prefecture|*ふくいけん で は きょうりゅう の かせき が みつかります。|Dinosaur fossils are found in Fukui Prefecture.
岐|キ|—|岐阜県|ぎふけん|🏞️|岐阜県には 海が ありません。|4|1|branch; fork|Gifu Prefecture|*ぎふけん に は うみ が ありません。|Gifu Prefecture has no sea.
阜|フ|—|岐阜県|ぎふけん|🛶|岐阜県は 日本の まん中あたりに あります。|4|1|hill|Gifu Prefecture|*ぎふけん は *にほん の まんなか あたり に あります。|Gifu Prefecture is near the middle of Japan.
静|セイ・ジョウ|しず・しず(か)・しず(まる)・しず(める)|静岡県|しずおかけん|🗻|静岡県から 大きな 山が 見えます。|4|3|quiet|Shizuoka Prefecture|*しずおかけん から おおきな やま が みえます。|You can see a big mountain from Shizuoka Prefecture.
梨|—|なし|山梨県|やまなしけん|🍇|山梨県は ぶどうが 有名です。|4|1|pear|Yamanashi Prefecture|*やまなしけん は ぶどう が ゆうめい です。|Yamanashi Prefecture is famous for grapes.
奈|ナ|—|神奈川県|かながわけん|⚓|神奈川県は 東京の 南に あります。|4|1|Nara (used in names)|Kanagawa Prefecture|*かながわけん は *とうきょう の みなみ に あります。|Kanagawa Prefecture is south of Tokyo.
阪|ハン|—|大阪府|おおさかふ|🐙|大阪府は たこやきが 有名です。|4|1|slope; Osaka|Osaka Prefecture|*おおさかふ は たこやき が ゆうめい です。|Osaka Prefecture is famous for takoyaki.
滋|ジ|—|滋賀県|しがけん|🐟|滋賀県には 日本で いちばん 大きな 湖が あります。|4|1|nourishing|Shiga Prefecture|*しがけん に は *にほん で いちばん おおきな みずうみ が あります。|Shiga Prefecture has the biggest lake in Japan.
賀|ガ|—|滋賀県|しがけん|🛥️|滋賀県は 京都府の となりに あります。|4|1|congratulations|Shiga Prefecture|*しがけん は *きょうとふ の となり に あります。|Shiga Prefecture is next to Kyoto Prefecture.
府|フ|—|京都府|きょうとふ|⛩️|京都府には 古い お寺が たくさん あります。|4|2|urban prefecture|Kyoto Prefecture|*きょうとふ に は ふるい おてら が たくさん あります。|Kyoto Prefecture has many old temples.
岡|—|おか|岡山県|おかやまけん|🍑|岡山県は ももが 有名です。|4|1|hill|Okayama Prefecture|*おかやまけん は もも が ゆうめい です。|Okayama Prefecture is famous for peaches.
香|コウ・キョウ|か・かお(り)・かお(る)|香川県|かがわけん|🍜|香川県は うどんが 有名です。|4|2|fragrance|Kagawa Prefecture|*かがわけん は うどん が ゆうめい です。|Kagawa Prefecture is famous for udon noodles.
媛|エン|—|愛媛県|えひめけん|🍊|愛媛県では みかんが よく とれます。|4|1|princess|Ehime Prefecture|*えひめけん で は みかん が よく とれます。|Many mandarin oranges are grown in Ehime Prefecture.
徳|トク|—|徳島県|とくしまけん|💃|徳島県では 夏に おどりの 大会が あります。|4|1|virtue|Tokushima Prefecture|*とくしまけん で は なつ に おどり の たいかい が あります。|Tokushima Prefecture has a dance festival in summer.
佐|サ|—|佐賀県|さがけん|🍵|佐賀県は 九州の 北に あります。|4|1|assistant|Saga Prefecture|*さがけん は *きゅうしゅう の きた に あります。|Saga Prefecture is in northern Kyushu.
崎|—|さき|長崎県|ながさきけん|⛪|長崎県には 島が たくさん あります。|4|1|cape|Nagasaki Prefecture|*ながさきけん に は しま が たくさん あります。|Nagasaki Prefecture has many islands.
熊|—|くま|熊本県|くまもとけん|🐻|熊本県は 九州の まん中に あります。|4|1|bear|Kumamoto Prefecture|*くまもとけん は *きゅうしゅう の まんなか に あります。|Kumamoto Prefecture is in the middle of Kyushu.
鹿|—|しか・か|鹿児島県|かごしまけん|🌋|鹿児島県には 火山の 島が あります。|4|1|deer|Kagoshima Prefecture|*かごしまけん に は かざん の しま が あります。|Kagoshima Prefecture has a volcanic island.
縄|ジョウ|なわ|沖縄県|おきなわけん|🌺|沖縄県は 日本の いちばん 南に あります。|4|1|rope|Okinawa Prefecture|*おきなわけん は *にほん の いちばん みなみ に あります。|Okinawa Prefecture is the southernmost part of Japan.
沖|—|おき|沖縄県|おきなわけん|🐠|沖縄県の 海は とても 青いです。|4|1|open sea|Okinawa Prefecture|*おきなわけん の うみ は とても あおい です。|The sea in Okinawa Prefecture is very blue.
芽|ガ|め|芽|め|🌱|たねから 芽が 出ました。|4|1|bud; sprout|sprout|たね から め が でました。|A sprout came out of the seed.
菜|サイ|な|野菜|やさい|🥬|野菜を 毎日 食べます。|4|2|vegetable|vegetable|やさい を まいにち たべます。|I eat vegetables every day.
梅|バイ|うめ|梅|うめ|🌸|和歌山県は 梅が 有名です。|4|1|Japanese apricot (ume)|ume (Japanese apricot)|*わかやまけん は うめ が ゆうめい です。|Wakayama Prefecture is famous for ume.
松|ショウ|まつ|松|まつ|🌲|公園に 大きな 松の 木が あります。|4|1|pine tree|pine tree|こうえん に おおきな まつ の き が あります。|There is a big pine tree in the park.
種|シュ|たね|種|たね|🌻|花の 種を まきます。|4|3|seed; kind|seed|はな の たね を まきます。|I plant flower seeds.
飯|ハン|めし|ご飯|ごはん|🍚|朝ご飯を 食べます。|4|4|cooked rice; meal|meal; cooked rice|あさごはん を たべます。|I eat breakfast.
塩|エン|しお|塩|しお|🧂|スープに 塩を 入れます。|4|2|salt|salt|スープ に しお を いれます。|I put salt in the soup.
焼|ショウ|や(く)・や(ける)|焼く|やく|🍳|魚を 焼きます。|4|2|bake; grill|to grill|さかな を やきます。|I grill fish.
料|リョウ|—|料理|りょうり|🍲|母と いっしょに 料理を します。|4|4|fee; materials|cooking|はは と いっしょ に りょうり を します。|I cook with my mother.
養|ヨウ|やしな(う)|栄養|えいよう|🥛|牛にゅうには 栄養が たくさん あります。|4|1|nourish; raise|nutrition|ぎゅうにゅう に は えいよう が たくさん あります。|Milk has a lot of nutrition.
健|ケン|すこ(やか)|健康|けんこう|💪|毎日 運動して 健康に すごします。|4|1|healthy|health|まいにち うんどう して けんこう に すごします。|I exercise every day and stay healthy.
康|コウ|—|健康|けんこう|🏃|早ね 早おきは 健康に よいです。|4|1|peace; health|health|はやね はやおき は けんこう に よい です。|Going to bed early and getting up early is good for your health.
浴|ヨク|あ(びる)・あ(びせる)|水浴び|みずあび|🚿|暑い 日に 水浴びを します。|4|2|bathe|splashing in water|あつい ひ に みずあび を します。|I splash in water on hot days.
冷|レイ|つめ(たい)・ひ(える)・ひ(や)・ひ(やす)・ひ(やかす)・さ(める)・さ(ます)|冷たい|つめたい|🥶|冷たい 水を 飲みます。|4|3|cold; cool|cold (to touch)|つめたい みず を のみます。|I drink cold water.
熱|ネツ|あつ(い)|熱|ねつ|🌡️|かぜを ひいて 熱が 出ました。|4|3|heat; fever|fever|かぜ を ひいて ねつ が でました。|I caught a cold and had a fever.
愛|アイ|—|愛犬|あいけん|💕|わたしの 愛犬は 白い 犬です。|4|3|love|beloved dog|わたし の あいけん は しろい いぬ です。|My beloved dog is a white dog.
笑|ショウ|わら(う)・え(む)|笑う|わらう|😄|友だちと 楽しく 笑います。|4|3|laugh; smile|to laugh|ともだち と たのしく わらいます。|I laugh happily with my friends.
泣|キュウ|な(く)|泣く|なく|😢|赤ちゃんが 泣いて います。|4|1|cry|to cry|あかちゃん が ないて います。|The baby is crying.
好|コウ|この(む)・す(く)|好き|すき|😍|わたしは 本を 読むのが 好きです。|4|3|like|to like|わたし は ほん を よむ の が すき です。|I like reading books.
念|ネン|—|記念|きねん|📷|入学の 記念に 写真を とります。|4|3|thought; wish|memory; commemoration|にゅうがく の きねん に しゃしん を とります。|We take a photo to remember starting school.
夫|フ・フウ|おっと|工夫|くふう|🛠️|紙コップを 工夫して おもちゃを 作ります。|4|3|husband; man|clever idea|かみコップ を くふう して おもちゃ を つくります。|I come up with a way to make a toy from paper cups.
孫|ソン|まご|孫|まご|👵|おばあちゃんが 孫と あそびます。|4|2|grandchild|grandchild|おばあちゃん が まご と あそびます。|Grandma plays with her grandchild.
児|ジ・ニ|—|児童|じどう|🧒|児童が 校庭で あそびます。|4|2|child|schoolchild|じどう が こうてい で あそびます。|Schoolchildren play in the schoolyard.
徒|ト|—|生徒|せいと|🧑‍🎓|中学校の 生徒が 歩いて います。|4|3|follower; pupil|student|ちゅうがっこう の せいと が あるいて います。|Junior high school students are walking.
老|ロウ|お(いる)・ふ(ける)|老人|ろうじん|👴|老人ホームの 人と 歌を 歌います。|4|3|old (age)|elderly person|ろうじんホーム の ひと と うた を うたいます。|We sing songs with people at the nursing home.
課|カ|—|放課後|ほうかご|🏫|放課後に 友だちと あそびます。|4|2|section; lesson|after school|ほうかご に ともだち と あそびます。|I play with my friends after school.
試|シ|こころ(みる)・ため(す)|試合|しあい|⚽|サッカーの 試合に 出ます。|4|4|try; test|match; game|サッカー の しあい に でます。|I play in a soccer match.
験|ケン・ゲン|—|試験|しけん|📝|試験の 前に 勉強します。|4|4|test; effect|exam|しけん の まえ に べんきょう します。|I study before the exam.
席|セキ|—|席|せき|🪑|自分の 席に すわります。|4|3|seat|seat|じぶん の せき に すわります。|I sit in my seat.
卒|ソツ|—|卒業|そつぎょう|🎓|六年生が 卒業します。|4|2|graduate|graduation|ろくねんせい が そつぎょう します。|The sixth graders graduate.
辞|ジ|や(める)|辞書|じしょ|📕|わからない ことばを 辞書で 調べます。|4|3|word; resign|dictionary|わからない ことば を じしょ で しらべます。|I look up words I don't know in the dictionary.
典|テン|—|辞典|じてん|📖|国語辞典を 引きます。|4|1|rule; book|dictionary|こくごじてん を ひきます。|I look something up in a Japanese dictionary.
説|セツ・ゼイ|と(く)|説明|せつめい|🧑‍🏫|先生が やり方を 説明します。|4|3|explain; theory|explanation|せんせい が やりかた を せつめい します。|The teacher explains how to do it.
訓|クン|—|訓練|くんれん|🚒|ひなん訓練を します。|4|2|teaching; Japanese reading|drill; training|ひなんくんれん を します。|We have an evacuation drill.
唱|ショウ|とな(える)|合唱|がっしょう|🎤|みんなで 合唱します。|4|1|chant; sing|chorus|みんな で がっしょう します。|We all sing together in a chorus.
億|オク|—|一億|いちおく|💰|日本の 人口は 一億人を こえます。|4|2|hundred million|100 million|*にほん の じんこう は いちおくにん を こえます。|Japan's population is over 100 million.
兆|チョウ|きざ(す)・きざ(し)|一兆|いっちょう|🌌|一兆は 一億の 一万ばいです。|4|2|trillion; sign|one trillion|いっちょう は いちおく の いちまんばい です。|One trillion is ten thousand times 100 million.
約|ヤク|—|約束|やくそく|🤙|友だちと あそぶ 約束を します。|4|3|promise; about|promise|ともだち と あそぶ やくそく を します。|I promise to play with my friend.
量|リョウ|はか(る)|量|りょう|⚖️|水の 量を はかります。|4|2|amount|amount|みず の りょう を はかります。|I measure the amount of water.
単|タン|—|単位|たんい|📐|長さの 単位は センチメートルです。|4|3|single; simple|unit|ながさ の たんい は センチメートル です。|The unit of length is the centimeter.
最|サイ|もっと(も)|最後|さいご|🏁|最後まで がんばって 走ります。|4|3|most|the last|さいご まで がんばって はしります。|I keep running hard to the end.
低|テイ|ひく(い)・ひく(める)・ひく(まる)|低い|ひくい|📉|この いすは 低いです。|4|2|low|low|この いす は ひくい です。|This chair is low.
底|テイ|そこ|底|そこ|🐚|海の 底に 貝が います。|4|2|bottom|bottom|うみ の そこ に かい が います。|There are shellfish at the bottom of the sea.
極|キョク・ゴク|きわ(める)・きわ(まる)・きわ(み)|南極|なんきょく|🐧|南極には ペンギンが います。|4|2|pole; extreme|the South Pole; Antarctica|なんきょく に は ペンギン が います。|There are penguins in Antarctica.
差|サ|さ(す)|差|さ|📊|二人の 点数の 差は 十点です。|4|3|difference|difference|ふたり の てんすう の さ は じゅってん です。|The difference between their scores is ten points.
側|ソク|がわ|右側|みぎがわ|🚶|道の 右側を 歩きます。|4|3|side|right side|みち の みぎがわ を あるきます。|I walk on the right side of the road.
辺|ヘン|あた(り)・べ|辺|へん|🔺|三角形には 辺が 三つ あります。|4|2|side; area|side (of a shape)|さんかくけい に は へん が みっつ あります。|A triangle has three sides.
周|シュウ|まわ(り)|周り|まわり|🔄|池の 周りを 歩きます。|4|2|around; lap|surroundings; around|いけ の まわり を あるきます。|I walk around the pond.
位|イ|くらい|一位|いちい|🥇|かけっこで 一位に なりました。|4|3|rank; place|first place|かけっこ で いちい に なりました。|I came in first place in the race.
置|チ|お(く)|置く|おく|📦|つくえに 本を 置きます。|4|3|put; place|to put|つくえ に ほん を おきます。|I put a book on the desk.
街|ガイ・カイ|まち|街|まち|🏙️|夜の 街に 明かりが つきます。|4|1|town; street|town; city streets|よる の まち に あかり が つきます。|Lights come on in the town at night.
郡|グン|—|郡|ぐん|🗺️|日高郡は 和歌山県に あります。|4|1|county; district|county|*ひだかぐん は *わかやまけん に あります。|Hidaka County is in Wakayama Prefecture.
陸|リク|—|大陸|たいりく|🌍|地球には 大きな 大陸が あります。|4|2|land|continent|ちきゅう に は おおきな たいりく が あります。|There are big continents on the Earth.
灯|トウ|ひ|電灯|でんとう|💡|へやの 電灯を つけます。|4|2|lamp; light|electric light|へや の でんとう を つけます。|I turn on the light in the room.
倉|ソウ|くら|倉|くら|🏚️|米を 倉に しまいます。|4|1|storehouse|storehouse|こめ を くら に しまいます。|We store rice in the storehouse.
働|ドウ|はたら(く)|働く|はたらく|👷|父は 工場で 働いて います。|4|3|work|to work|ちち は こうじょう で はたらいて います。|My father works at a factory.
労|ロウ|—|苦労|くろう|😓|苦労して 山に 登りました。|4|3|labor; toil|hardship|くろう して やま に のぼりました。|It was hard work to climb the mountain.
官|カン|—|外交官|がいこうかん|🧑‍💼|外交官は 外国で 働きます。|4|3|government official|diplomat|がいこうかん は がいこく で はたらきます。|Diplomats work in foreign countries.
司|シ|—|司会|しかい|🎙️|学級会の 司会を します。|4|1|direct; manage|master of ceremonies|がっきゅうかい の しかい を します。|I lead the class meeting.
臣|シン・ジン|—|大臣|だいじん|🎩|大臣が 話を します。|4|2|minister; retainer|government minister|だいじん が はなし を します。|The minister gives a speech.
軍|グン|—|軍手|ぐんて|🧤|軍手を はめて 草を とります。|4|2|army|work gloves|ぐんて を はめて くさ を とります。|I put on work gloves and pull weeds.
兵|ヘイ・ヒョウ|—|兵隊|へいたい|💂|おもちゃの 兵隊を ならべます。|4|2|soldier|soldier|おもちゃ の へいたい を ならべます。|I line up toy soldiers.
隊|タイ|—|隊列|たいれつ|🚸|隊列を 組んで 歩きます。|4|1|troop; group|formation|たいれつ を くんで あるきます。|We walk in formation.
戦|セン|いくさ・たたか(う)|作戦|さくせん|📋|ドッジボールの 作戦を 立てます。|4|3|war; battle|strategy|ドッジボール の さくせん を たてます。|We make a plan for dodgeball.
争|ソウ|あらそ(う)|争う|あらそう|🤼|二人で ボールを 争います。|4|3|compete; fight|to compete|ふたり で ボール を あらそいます。|Two people compete for the ball.
競|キョウ・ケイ|きそ(う)・せ(る)|競争|きょうそう|🏃‍♂️|かけっこで 競争します。|4|2|compete|race; competition|かけっこ で きょうそう します。|We have a running race.
敗|ハイ|やぶ(れる)|勝敗|しょうはい|🏆|さいごの 一点で 勝敗が 決まりました。|4|3|defeat|victory or defeat|さいご の いってん で しょうはい が きまりました。|The last point decided the winner.
勇|ユウ|いさ(む)|勇気|ゆうき|🦁|勇気を 出して 手を 上げます。|4|2|brave|courage|ゆうき を だして て を あげます。|I find the courage to raise my hand.
努|ド|つと(める)|努力|どりょく|🏋️|毎日 努力して 練習します。|4|3|effort|effort|まいにち どりょく して れんしゅう します。|I work hard and practice every day.
功|コウ・ク|—|成功|せいこう|🎉|さかあがりに 成功しました。|4|1|merit; success|success|さかあがり に せいこう しました。|I succeeded in doing a pullover on the bar.
衣|イ|ころも|衣服|いふく|👘|衣服を きれいに たたみます。|4|2|clothing|clothing|いふく を きれい に たたみます。|I fold my clothes neatly.
帯|タイ|お(びる)・おび|帯|おび|🥋|ゆかたの 帯を しめます。|4|2|belt; sash|obi (kimono sash)|ゆかた の おび を しめます。|I tie the sash of my yukata.
束|ソク|たば|花束|はなたば|💐|先生に 花束を わたします。|4|3|bundle|bouquet|せんせい に はなたば を わたします。|I give a bouquet to the teacher.
鏡|キョウ|かがみ|鏡|かがみ|🪞|鏡で 顔を 見ます。|4|1|mirror|mirror|かがみ で かお を みます。|I look at my face in the mirror.
旗|キ|はた|旗|はた|🚩|運動会で 旗を ふります。|4|1|flag|flag|うんどうかい で はた を ふります。|I wave a flag at sports day.
飛|ヒ|と(ぶ)・と(ばす)|飛行機|ひこうき|✈️|飛行機が 空を 飛びます。|4|3|fly|airplane|ひこうき が そら を とびます。|An airplane flies in the sky.
輪|リン|わ|車輪|しゃりん|🛞|自転車の 車輪が 回ります。|4|2|ring; wheel|wheel|じてんしゃ の しゃりん が まわります。|The bicycle wheels turn.
便|ベン・ビン|たよ(り)|便り|たより|💌|友だちから 便りが とどきました。|4|3|convenience; mail|letter; news|ともだち から たより が とどきました。|A letter came from my friend.
連|レン|つら(なる)・つら(ねる)・つ(れる)|連れる|つれる|🐕|犬を 連れて 公園へ 行きます。|4|3|take along; connect|to take along|いぬ を つれて こうえん へ いきます。|I take my dog to the park.
達|タツ|—|友達|ともだち|👫|友達と なかよく あそびます。|4|3|reach; plural|friend|ともだち と なかよく あそびます。|I play nicely with my friends.
器|キ|うつわ|楽器|がっき|🎺|音楽の 時間に 楽器を ふきます。|4|1|container; tool|musical instrument|おんがく の じかん に がっき を ふきます。|I play an instrument in music class.
械|カイ|—|機械|きかい|⚙️|工場の 機械が 動いて います。|4|2|machine|machine|こうじょう の きかい が うごいて います。|The factory machines are running.
機|キ|はた|せんたく機|せんたくき|🫧|せんたく機で 服を あらいます。|4|3|machine; chance|washing machine|せんたくき で ふく を あらいます。|I wash clothes in the washing machine.
印|イン|しるし|目印|めじるし|📍|木に 目印を つけます。|4|2|mark; stamp|mark; landmark|き に めじるし を つけます。|I put a mark on the tree.
刷|サツ|す(る)|印刷|いんさつ|🖨️|プリントを 印刷します。|4|2|print|printing|プリント を いんさつ します。|I print the worksheets.
選|セン|えら(ぶ)|選ぶ|えらぶ|👈|すきな 色を 選びます。|4|3|choose|to choose|すきな いろ を えらびます。|I choose my favorite color.
挙|キョ|あ(げる)・あ(がる)|選挙|せんきょ|🗳️|選挙で 町長を 選びます。|4|1|raise; hold|election|せんきょ で ちょうちょう を えらびます。|We choose the mayor in an election.
票|ヒョウ|—|投票|とうひょう|📮|学級委員を 投票で 決めます。|4|1|vote; ballot|vote|がっきゅういいん を とうひょう で きめます。|We choose the class representative by vote.
議|ギ|—|会議|かいぎ|👥|みんなで 会議を します。|4|3|discuss|meeting|みんな で かいぎ を します。|We all have a meeting.
民|ミン|たみ|市民|しみん|🏘️|市民の ための 図書館です。|4|3|people; nation|citizen|しみん の ため の としょかん です。|It is a library for the citizens.
漁|ギョ・リョウ|—|漁船|ぎょせん|🎣|漁船が 港に もどります。|4|2|fishing|fishing boat|ぎょせん が みなと に もどります。|The fishing boat returns to the port.
牧|ボク|まき|牧場|ぼくじょう|🐄|牧場で 牛を そだてます。|4|1|pasture|ranch; farm|ぼくじょう で うし を そだてます。|Cows are raised on the ranch.
果|カ|は(たす)・は(てる)・は(て)|果物|くだもの|🍎|おやつに 果物を 食べます。|4|3|fruit; result|fruit|おやつ に くだもの を たべます。|I eat fruit for a snack.
産|サン|う(む)・う(まれる)・うぶ|産む|うむ|🥚|にわとりが たまごを 産みます。|4|3|give birth; produce|to lay (eggs)|にわとり が たまご を うみます。|Hens lay eggs.
材|ザイ|—|木材|もくざい|🪵|木材で 家を たてます。|4|2|material; lumber|lumber|もくざい で いえ を たてます。|Houses are built with lumber.
季|キ|—|季節|きせつ|🍂|日本には 四つの 季節が あります。|4|2|season|season|*にほん に は よっつ の きせつ が あります。|Japan has four seasons.
節|セツ・セチ|ふし|節分|せつぶん|👹|節分に 豆を まきます。|4|1|season; joint|Setsubun (bean-throwing day)|せつぶん に まめ を まきます。|We throw beans on Setsubun.
候|コウ|そうろう|天候|てんこう|🌦️|山の 天候は かわりやすいです。|4|3|weather; season|weather|やま の てんこう は かわりやすい です。|The weather in the mountains changes easily.
景|ケイ|—|景色|けしき|🌄|山の 上から 景色を ながめます。|4|3|scenery; view|scenery|やま の うえ から けしき を ながめます。|I look at the view from the top of the mountain.
照|ショウ|て(る)・て(らす)・て(れる)|照らす|てらす|🔦|ライトで 足元を 照らします。|4|2|shine on|to light up|ライト で あしもと を てらします。|I light up my feet with a flashlight.
建|ケン・コン|た(てる)・た(つ)|建物|たてもの|🏢|駅の 前に 大きな 建物が あります。|4|4|build|building|えき の まえ に おおきな たてもの が あります。|There is a big building in front of the station.
積|セキ|つ(む)・つ(もる)|積む|つむ|🧱|積み木を 高く 積みます。|4|3|pile up|to pile up|つみき を たかく つみます。|I stack the blocks high.
折|セツ|お(る)・おり・お(れる)|折る|おる|🦢|紙で つるを 折ります。|4|3|fold; break|to fold|かみ で つる を おります。|I fold a paper crane.
結|ケツ|むす(ぶ)・ゆ(う)・ゆ(わえる)|結ぶ|むすぶ|🎀|くつの ひもを 結びます。|4|1|tie; join|to tie|くつ の ひも を むすびます。|I tie my shoelaces.
固|コ|かた(める)・かた(まる)・かた(い)|固い|かたい|🪨|この パンは 固いです。|4|2|hard; firm|hard|この パン は かたい です。|This bread is hard.
観|カン|—|観察|かんさつ|🔍|あさがおを 観察します。|4|3|watch; view|observation|あさがお を かんさつ します。|I observe morning glories.
察|サツ|—|観察|かんさつ|🐜|ありの 動きを 観察します。|4|3|guess; observe|observation|あり の うごき を かんさつ します。|I watch how the ants move.
覚|カク|おぼ(える)・さ(ます)・さ(める)|覚える|おぼえる|🧠|漢字を 覚えます。|4|3|remember; wake|to memorize|かんじ を おぼえます。|I memorize kanji.
録|ロク|—|記録|きろく|📒|毎日 天気を 記録します。|4|2|record|record|まいにち てんき を きろく します。|I record the weather every day.
案|アン|—|案内|あんない|🧭|学校の 中を 案内します。|4|1|plan; idea|guide; showing around|がっこう の なか を あんない します。|I show people around the school.
変|ヘン|か(わる)・か(える)|変わる|かわる|🐛|青虫が ちょうに 変わります。|4|3|change; strange|to change|あおむし が ちょう に かわります。|A caterpillar turns into a butterfly.
改|カイ|あらた(める)・あらた(まる)|改札|かいさつ|🚉|駅の 改札を 通ります。|4|2|reform; check|ticket gate|えき の かいさつ を とおります。|I go through the ticket gate at the station.
加|カ|くわ(える)・くわ(わる)|加える|くわえる|➕|スープに 水を 加えます。|4|3|add|to add|スープ に みず を くわえます。|I add water to the soup.
続|ゾク|つづ(く)・つづ(ける)|続く|つづく|🔁|雨の 日が 続きます。|4|3|continue|to continue|あめ の ひ が つづきます。|Rainy days continue.
伝|デン|つた(わる)・つた(える)・つた(う)|伝える|つたえる|📞|電話で 友だちに 伝えます。|4|3|tell; convey|to tell|でんわ で ともだち に つたえます。|I tell my friend on the phone.
不|フ・ブ|—|不安|ふあん|😟|はじめての 場所は 不安です。|4|4|not; un-|worry; anxiety|はじめて の ばしょ は ふあん です。|I feel nervous in a new place.
未|ミ|—|未来|みらい|🚀|未来の 車を 考えます。|4|3|not yet|future|みらい の くるま を かんがえます。|I think about cars of the future.
無|ム・ブ|な(い)|無理|むり|🙅|無理を しないで 休みます。|4|3|nothing; without|too much; impossible|むり を しないで やすみます。|I rest instead of pushing myself too hard.
必|ヒツ|かなら(ず)|必ず|かならず|✅|明日は 必ず 来て ください。|4|3|certain; must|surely; without fail|あした は かならず きて ください。|Please be sure to come tomorrow.
要|ヨウ|かなめ・い(る)|必要|ひつよう|🎒|図工に はさみが 必要です。|4|3|need; main point|necessary|ずこう に はさみ が ひつよう です。|Scissors are needed for art class.
共|キョウ|とも|共に|ともに|🤝|みんなと 共に 歩きます。|4|3|together|together|みんな と ともに あるきます。|I walk together with everyone.
協|キョウ|—|協力|きょうりょく|🙌|みんなで 協力して はこびます。|4|2|cooperate|cooperation|みんな で きょうりょく して はこびます。|We all work together to carry it.
仲|チュウ|なか|仲よし|なかよし|👭|二人は 仲よしです。|4|2|relationship|good friends|ふたり は なかよし です。|The two of them are good friends.
各|カク|おのおの|各自|かくじ|🙋|各自で 道具を 用意します。|4|2|each|each person|かくじ で どうぐ を ようい します。|Each person prepares their own tools.
別|ベツ|わか(れる)|別れる|わかれる|👋|駅で 友だちと 別れます。|4|4|separate; another|to part; to say goodbye|えき で ともだち と わかれます。|I say goodbye to my friend at the station.
祝|シュク・シュウ|いわ(う)|お祝い|おいわい|🎂|たん生日を お祝いします。|4|2|celebrate|celebration|たんじょうび を おいわい します。|We celebrate a birthday.
初|ショ|はじ(め)・はじ(めて)・はつ・うい・そ(める)|初めて|はじめて|🔰|初めて 自転車に のりました。|4|3|first; beginning|for the first time|はじめて じてんしゃ に のりました。|I rode a bicycle for the first time.
参|サン|まい(る)|お参り|おまいり|🙏|お寺に お参りします。|4|3|visit; join|visiting (a temple or shrine)|おてら に おまいり します。|I visit a temple to pray.
願|ガン|ねが(う)|願い|ねがい|🌠|星に 願いを かけます。|4|3|wish; request|wish|ほし に ねがい を かけます。|I make a wish on a star.
希|キ|—|希望|きぼう|🌈|希望を もって 前へ すすみます。|4|2|hope; rare|hope|きぼう を もって まえ へ すすみます。|I move forward with hope.
貨|カ|—|金貨|きんか|🟡|金貨が 光って います。|4|2|money; goods|gold coin|きんか が ひかって います。|The gold coins are shining.
札|サツ|ふだ|名札|なふだ|🏷️|むねに 名札を つけます。|4|2|bill; tag|name tag|むね に なふだ を つけます。|I wear a name tag on my chest.
借|シャク|か(りる)|借りる|かりる|📘|図書館で 本を 借ります。|4|4|borrow|to borrow|としょかん で ほん を かります。|I borrow books from the library.
給|キュウ|—|給食|きゅうしょく|🍱|みんなで 給食を 食べます。|4|3|supply; provide|school lunch|みんな で きゅうしょく を たべます。|We all eat school lunch together.
利|リ|き(く)|便利|べんり|🔧|この 道具は とても 便利です。|4|3|profit; useful|convenient|この どうぐ は とても べんり です。|This tool is very convenient.
昨|サク|—|昨日|きのう|📅|昨日は 雨でした。|4|3|previous|yesterday|きのう は あめ でした。|It was rainy yesterday.
令|レイ|—|号令|ごうれい|📣|号令で 立ちます。|4|2|order; command|command|ごうれい で たちます。|We stand up on command.
末|マツ・バツ|すえ|週末|しゅうまつ|🏖️|週末に 海へ 行きます。|4|3|end|weekend|しゅうまつ に うみ へ いきます。|I go to the sea on the weekend.
以|イ|—|以上|いじょう|⬆️|十さい以上の 人が 入れます。|4|4|by means of; from|or more|じゅっさい いじょう の ひと が はいれます。|People ten years old or older can enter.
順|ジュン|—|順番|じゅんばん|🔢|順番に ならびます。|4|2|order; turn|order; turn|じゅんばん に ならびます。|We line up in order.
清|セイ・ショウ|きよ(い)・きよ(まる)・きよ(める)|清い|きよい|✨|清い 川の 水が 流れます。|4|2|pure; clean|clear; pure|きよい かわ の みず が ながれます。|Clear river water flows.
浅|セン|あさ(い)|浅い|あさい|🏝️|川の 浅い ところで あそびます。|4|2|shallow|shallow|かわ の あさい ところ で あそびます。|I play in the shallow part of the river.
満|マン|み(ちる)・み(たす)|満月|まんげつ|🌕|今夜は 満月です。|4|3|full|full moon|こんや は まんげつ です。|There is a full moon tonight.
欠|ケツ|か(ける)・か(く)|欠ける|かける|🌗|月が 欠けて 見えます。|4|3|lack; missing|to be missing a part|つき が かけて みえます。|The moon looks partly missing.
残|ザン|のこ(る)・のこ(す)|残る|のこる|🍙|おにぎりが 一つ 残って います。|4|3|remain|to be left over|おにぎり が ひとつ のこって います。|One rice ball is left.
英|エイ|—|英語|えいご|🔤|英語で あいさつします。|4|4|England; excellent|English (language)|えいご で あいさつ します。|I say hello in English.
栄|エイ|さか(える)・は(え)・は(える)|栄える|さかえる|🏮|むかし この 町は 栄えました。|4|2|prosper; glory|to prosper|むかし この まち は さかえました。|This town prospered long ago.
特|トク|—|特別|とくべつ|🌟|今日は 特別な 日です。|4|4|special|special|きょう は とくべつな ひ です。|Today is a special day.
良|リョウ|よ(い)|良い|よい|👍|今日は 天気が 良いです。|4|3|good|good|きょう は てんき が よい です。|The weather is good today.
博|ハク・バク|—|博物館|はくぶつかん|🦕|博物館で きょうりゅうの ほねを 見ます。|4|1|wide knowledge; exhibit|museum|はくぶつかん で きょうりゅう の ほね を みます。|I see dinosaur bones at the museum.
的|テキ|まと|的|まと|🎯|ボールを 的に 当てます。|4|3|target; -like|target|ボール を まと に あてます。|I hit the target with the ball.
標|ヒョウ|—|目標|もくひょう|📌|今年の 目標を 立てます。|4|1|sign; mark|goal|ことし の もくひょう を たてます。|I set my goal for this year.
成|セイ・ジョウ|な(る)・な(す)|完成|かんせい|🖼️|みんなの 絵が 完成しました。|4|3|become; achieve|completion|みんな の え が かんせい しました。|Everyone's pictures are finished.
完|カン|—|完走|かんそう|🏃‍♀️|マラソンを 完走しました。|4|3|complete|finishing a race|マラソン を かんそう しました。|I finished the marathon.
失|シツ|うしな(う)|失敗|しっぱい|😣|失敗しても もう一度 やって みます。|4|3|lose; mistake|mistake; failure|しっぱい して も もういちど やって みます。|Even if I fail, I will try again.
然|ゼン・ネン|—|自然|しぜん|🏕️|山の 自然を 楽しみます。|4|3|natural; so|nature|やま の しぜん を たのしみます。|I enjoy the nature of the mountains.
巣|ソウ|す|巣|す|🪺|鳥が 木の 上に 巣を 作ります。|4|1|nest|nest|とり が き の うえ に す を つくります。|A bird builds a nest in a tree.
散|サン|ち(る)・ち(らす)・ち(らかす)・ち(らかる)|散歩|さんぽ|🦮|朝 公園を 散歩します。|4|3|scatter|walk; stroll|あさ こうえん を さんぽ します。|I take a walk in the park in the morning.
害|ガイ|—|害虫|がいちゅう|🦗|害虫が 葉を 食べます。|4|3|harm|harmful insect; pest|がいちゅう が ^は を たべます。|Pests eat the leaves.
芸|ゲイ|—|園芸|えんげい|🪴|園芸で 花を そだてます。|4|2|art; skill|gardening|えんげい で はな を そだてます。|I grow flowers as a gardening hobby.
法|ホウ・ハッ・ホッ|—|方法|ほうほう|🧩|べんりな 方法を 考えます。|4|3|law; method|method; way|べんりな ほうほう を かんがえます。|I think of a useful way to do it.
治|ジ・チ|おさ(める)・おさ(まる)・なお(る)・なお(す)|治る|なおる|🤕|けがが 治りました。|4|3|cure; govern|to heal|けが が なおりました。|My injury has healed.
信|シン|—|信号|しんごう|🚦|信号が 青に なりました。|4|3|believe; signal|traffic light|しんごう が あお に なりました。|The traffic light turned green.
関|カン|せき・かか(わる)|関所|せきしょ|🚧|むかしの 関所を 見学します。|4|3|gate; connection|checkpoint|むかし の せきしょ を けんがく します。|We visit an old checkpoint.
省|セイ・ショウ|かえり(みる)・はぶ(く)|反省|はんせい|🙇|けんかした ことを 反省します。|4|2|reflect; ministry|reflecting on oneself|けんか した こと を はんせい します。|I think about my mistake of getting into a fight.
類|ルイ|—|種類|しゅるい|🐡|いろいろな 種類の 魚が います。|4|3|kind; type|kind; type|いろいろな しゅるい の さかな が います。|There are many kinds of fish.
例|レイ|たと(える)|例|れい|💬|黒板に 例を 書きます。|4|3|example|example|こくばん に れい を かきます。|The teacher writes an example on the blackboard.
径|ケイ|—|直径|ちょっけい|⭕|円の 直径を はかります。|4|1|diameter; path|diameter|えん の ちょっけい を はかります。|I measure the diameter of the circle.
副|フク|—|副会長|ふくかいちょう|🥈|副会長に えらばれました。|4|2|vice-; sub-|vice president|ふくかいちょう に えらばれました。|I was chosen as vice president.
氏|シ|うじ|氏名|しめい|🪪|テストに 氏名を 書きます。|4|1|family name|full name|テスト に しめい を かきます。|I write my full name on the test.
求|キュウ|もと(める)|求める|もとめる|🆘|大きな 声で 助けを 求めます。|4|3|request; seek|to ask for|おおきな こえ で たすけ を もとめます。|I call loudly for help.
望|ボウ・モウ|のぞ(む)|望遠鏡|ぼうえんきょう|🔭|望遠鏡で 星を 見ます。|4|3|hope; view|telescope|ぼうえんきょう で ほし を みます。|I look at the stars through a telescope.
包|ホウ|つつ(む)|包む|つつむ|🍬|おかしを 紙で 包みます。|4|2|wrap|to wrap|おかし を かみ で つつみます。|I wrap sweets in paper.
付|フ|つ(ける)・つ(く)|付ける|つける|📎|名前を 付けます。|4|3|attach|to give (a name)|なまえ を つけます。|I give it a name.
管|カン|くだ|水道管|すいどうかん|🚰|水道管を 水が 通ります。|4|2|pipe; manage|water pipe|すいどうかん を みず が とおります。|Water flows through the water pipe.
桜|オウ|さくら|桜|さくら|🌸|春に 桜の 花が さきます。|5|1|cherry blossom|cherry blossom|はる に さくら の はな が さきます。|Cherry blossoms bloom in spring.
枝|シ|えだ|枝|えだ|🪵|木の 枝に 鳥が とまって います。|5|2|branch|branch|き の えだ に とり が とまって います。|A bird is perched on a tree branch.
幹|カン|みき|幹|みき|🌳|太い 幹の 木が 立って います。|5|1|trunk|tree trunk|ふとい みき の き が たって います。|A tree with a thick trunk is standing.
肥|ヒ|こ(える)・こ(え)・こ(やす)・こ(やし)|肥料|ひりょう|🧑‍🌾|畑に 肥料を まきます。|5|1|fertilizer; fat|fertilizer|はたけ に ひりょう を まきます。|I spread fertilizer on the field.
耕|コウ|たがや(す)|耕す|たがやす|🚜|春に なったら 畑を 耕します。|5|2|plow; cultivate|to plow|はる に なったら はたけ を たがやします。|When spring comes, I plow the field.
飼|シ|か(う)|飼う|かう|🐕|家で 犬を 飼って います。|5|1|keep (an animal)|to keep (a pet)|いえ で いぬ を かって います。|We have a dog at home.
象|ショウ・ゾウ|—|象|ぞう|🐘|動物園で 象を 見ました。|5|2|elephant; image|elephant|どうぶつえん で ぞう を みました。|I saw an elephant at the zoo.
豊|ホウ|ゆた(か)|豊か|ゆたか|🌾|この 村は 自然が 豊かです。|5|2|rich; plentiful|rich; abundant|この むら は しぜん が ゆたか です。|This village is rich in nature.
河|カ|かわ|運河|うんが|🏞️|大きな 船が 運河を 通ります。|5|2|river|canal|おおきな ふね が うんが を とおります。|A big ship goes through the canal.
境|キョウ・ケイ|さかい|境|さかい|🗺️|二つの 国の 境に 山が あります。|5|2|border|border|ふたつ の くに の さかい に やま が あります。|There is a mountain on the border between the two countries.
眼|ガン・ゲン|まなこ|眼科|がんか|👁️|目が いたいので 眼科に 行きます。|5|1|eye|eye doctor|め が いたい ので がんか に いきます。|My eye hurts, so I go to the eye doctor.
脈|ミャク|—|脈|みゃく|💓|手首で 脈を はかります。|5|1|pulse; vein|pulse|てくび で みゃく を はかります。|I take my pulse at my wrist.
液|エキ|—|液体|えきたい|🧴|水や 牛にゅうは 液体です。|5|2|liquid|liquid|みず や ぎゅうにゅう は えきたい です。|Water and milk are liquids.
酸|サン|す(い)|酸素|さんそ|🫧|わたしたちは 酸素を すって 生きて います。|5|1|acid; sour|oxygen|わたしたち は さんそ を すって いきて います。|We live by breathing oxygen.
素|ソ・ス|—|素直|すなお|😌|友だちの 話を 素直に 聞きます。|5|1|element; plain|honest; obedient|ともだち の はなし を すなお に ききます。|I listen honestly to what my friend says.
災|サイ|わざわ(い)|災害|さいがい|🌪️|災害に そなえて 水を 用意します。|5|1|disaster|disaster|さいがい に そなえて みず を ようい します。|We prepare water in case of a disaster.
防|ボウ|ふせ(ぐ)|防ぐ|ふせぐ|🧯|かぜを 防ぐために 手を あらいます。|5|2|prevent; defend|to prevent|かぜ を ふせぐ ため に て を あらいます。|I wash my hands to prevent colds.
険|ケン|けわ(しい)|険しい|けわしい|⛰️|険しい 山道を 登ります。|5|3|steep; dangerous|steep|けわしい やまみち を のぼります。|I climb a steep mountain path.
救|キュウ|すく(う)|救急車|きゅうきゅうしゃ|🚑|救急車が 走って きます。|5|1|rescue|ambulance|きゅうきゅうしゃ が はしって きます。|An ambulance is coming.
護|ゴ|—|救護|きゅうご|⛑️|けがを した 人を 救護します。|5|1|protect|first aid; care|けが を した ひと を きゅうご します。|We give first aid to an injured person.
鉱|コウ|—|鉱石|こうせき|💎|山で きれいな 鉱石を 見つけました。|5|2|ore; mineral|ore; mineral|やま で きれいな こうせき を みつけました。|I found a beautiful mineral in the mountains.
銅|ドウ|—|銅|どう|🥉|十円玉は 銅で できて います。|5|2|copper|copper|じゅうえんだま は どう で できて います。|Ten-yen coins are made of copper.
綿|メン|わた|綿|わた|☁️|ふとんに 綿を つめます。|5|2|cotton|cotton|ふとん に わた を つめます。|I stuff cotton into the futon.
布|フ|ぬの|布|ぬの|🧵|布で ふくろを 作ります。|5|2|cloth|cloth|ぬの で ふくろ を つくります。|I make a bag out of cloth.
織|ショク・シキ|お(る)|織る|おる|🧶|はたで 布を 織ります。|5|1|weave|to weave|はた で ぬの を おります。|I weave cloth on a loom.
歴|レキ|—|歴史|れきし|📜|日本の 歴史を 学びます。|5|2|history; continue|history|*にほん の れきし を まなびます。|I study Japanese history.
史|シ|—|日本史|にほんし|📖|兄は 日本史の 本を 読んで います。|5|2|history|Japanese history|あに は にほんし の ほん を よんで います。|My older brother is reading a book on Japanese history.
祖|ソ|—|祖父|そふ|👴|夏休みに 祖父の 家へ 行きます。|5|3|ancestor|grandfather|なつやすみ に そふ の いえ へ いきます。|I go to my grandfather's house during summer vacation.
武|ブ・ム|—|武士|ぶし|⚔️|昔の 武士は 刀を 持って いました。|5|2|military; warrior|samurai|むかし の ぶし は かたな を もって いました。|Samurai long ago carried swords.
士|シ|—|力士|りきし|🤼|力士が すもうを とって います。|5|1|warrior; gentleman|sumo wrestler|りきし が すもう を とって います。|Sumo wrestlers are wrestling.
仏|ブツ|ほとけ|大仏|だいぶつ|🛕|奈良の 大仏は とても 大きいです。|5|2|Buddha|Great Buddha|*なら の だいぶつ は とても おおきい です。|The Great Buddha of Nara is very big.
像|ゾウ|—|仏像|ぶつぞう|🗿|お寺で 仏像を 見ました。|5|2|statue; image|Buddhist statue|おてら で ぶつぞう を みました。|I saw a Buddhist statue at the temple.
墓|ボ|はか|墓|はか|🪦|お墓に 花を そなえます。|5|1|grave|grave|おはか に はな を そなえます。|I put flowers on the grave.
堂|ドウ|—|食堂|しょくどう|🍽️|お昼ごはんは 食堂で 食べます。|5|4|hall|dining hall; cafeteria|おひるごはん は しょくどう で たべます。|I eat lunch in the cafeteria.
舎|シャ|—|校舎|こうしゃ|🏫|新しい 校舎で 勉強します。|5|1|building; quarters|school building|あたらしい こうしゃ で べんきょう します。|We study in the new school building.
政|セイ・ショウ|まつりごと|政治|せいじ|🏛️|国の 政治に ついて 話し合います。|5|3|government; politics|politics|くに の せいじ に ついて はなしあいます。|We talk about the nation's politics.
制|セイ|—|制服|せいふく|👔|中学校では 制服を 着ます。|5|3|system; control|school uniform|ちゅうがっこう で は せいふく を きます。|We wear uniforms in junior high school.
統|トウ|す(べる)|伝統|でんとう|🎎|この 町には 古い 伝統が あります。|5|1|unite; govern|tradition|この まち に は ふるい でんとう が あります。|This town has old traditions.
領|リョウ|—|大統領|だいとうりょう|🧑‍💼|大統領が テレビで 話して います。|5|2|territory; govern|president (of a country)|だいとうりょう が テレビ で はなして います。|The president is speaking on TV.
総|ソウ|—|総理大臣|そうりだいじん|🎤|総理大臣が 国会で 話します。|5|2|whole; general|prime minister|そうりだいじん が こっかい で はなします。|The prime minister speaks in the Diet.
財|ザイ・サイ|—|財布|さいふ|👛|財布に お金を 入れます。|5|3|wealth; property|wallet|さいふ に おかね を いれます。|I put money in my wallet.
貯|チョ|—|貯金|ちょきん|🐷|おこづかいを 貯金します。|5|2|save; store|savings|おこづかい を ちょきん します。|I save my allowance.
税|ゼイ|—|税金|ぜいきん|🧾|買い物を すると 税金を はらいます。|5|2|tax|tax|かいもの を する と ぜいきん を はらいます。|When we shop, we pay tax.
費|ヒ|つい(やす)・つい(える)|費用|ひよう|💴|旅行の 費用を 計算します。|5|3|cost; expense|cost|りょこう の ひよう を けいさん します。|I calculate the cost of the trip.
貸|タイ|か(す)|貸す|かす|🤝|友だちに 本を 貸します。|5|4|lend|to lend|ともだち に ほん を かします。|I lend a book to my friend.
価|カ|あたい|定価|ていか|🏷️|この 本の 定価は 千円です。|5|1|price; value|list price|この ほん の ていか は せんえん です。|The price of this book is 1,000 yen.
額|ガク|ひたい|金額|きんがく|💰|買い物の 金額を 計算します。|5|2|amount; forehead|amount of money|かいもの の きんがく を けいさん します。|I calculate how much the shopping costs.
益|エキ・ヤク|—|利益|りえき|📈|店の 利益が ふえました。|5|1|benefit; profit|profit|みせ の りえき が ふえました。|The shop's profits increased.
損|ソン|そこ(なう)・そこ(ねる)|損|そん|📉|むだづかいを して 損を しました。|5|2|loss|loss|むだづかい を して そん を しました。|I wasted money and lost out.
得|トク|え(る)・う(る)|得意|とくい|😄|わたしは 算数が 得意です。|5|3|gain; good at|being good at|わたし は さんすう が とくい です。|I am good at math.
貿|ボウ|—|貿易|ぼうえき|🚢|日本は 外国と 貿易を して います。|5|2|trade|trade|*にほん は がいこく と ぼうえき を して います。|Japan trades with other countries.
易|エキ・イ|やさ(しい)|易しい|やさしい|🔰|この 問題は 易しいです。|5|3|easy; trade|easy|この もんだい は やさしい です。|This problem is easy.
輸|ユ|—|輸入|ゆにゅう|📦|外国から 小麦を 輸入します。|5|2|transport|import|がいこく から こむぎ を ゆにゅう します。|We import wheat from other countries.
資|シ|—|資料|しりょう|📑|図書館で 資料を 集めます。|5|3|resources; capital|materials; data|としょかん で しりょう を あつめます。|I collect materials at the library.
営|エイ|いとな(む)|営業|えいぎょう|🏪|この 店は 夜まで 営業して います。|5|2|operate; manage|business (being open)|この みせ は よる まで えいぎょう して います。|This shop is open until night.
授|ジュ|さず(ける)・さず(かる)|授業|じゅぎょう|👩‍🏫|三時間目は 理科の 授業です。|5|1|teach; give|class; lesson|さんじかんめ は りか の じゅぎょう です。|Third period is science class.
講|コウ|—|講師|こうし|🎙️|講師の 先生が 話を します。|5|2|lecture|lecturer|こうし の せんせい が はなし を します。|The guest teacher gives a talk.
師|シ|—|教師|きょうし|🧑‍🏫|姉は 小学校の 教師です。|5|3|teacher; master|teacher|あね は しょうがっこう の きょうし です。|My older sister is an elementary school teacher.
修|シュウ・シュ|おさ(める)・おさ(まる)|修学旅行|しゅうがくりょこう|🚌|六年生は 修学旅行に 行きます。|5|1|study; repair|school trip|ろくねんせい は しゅうがくりょこう に いきます。|The sixth graders go on a school trip.
績|セキ|—|成績|せいせき|📊|テストの 成績が 上がりました。|5|2|results; achievement|grades; results|テスト の せいせき が あがりました。|My test scores went up.
識|シキ|—|知識|ちしき|🧠|本を 読んで 知識を ふやします。|5|3|know; recognize|knowledge|ほん を よんで ちしき を ふやします。|I gain knowledge by reading books.
技|ギ|わざ|技|わざ|🥋|じゅうどうの 技を 練習します。|5|2|skill; technique|technique; move|じゅうどう の わざ を れんしゅう します。|I practice judo moves.
能|ノウ|—|能力|のうりょく|💪|人には いろいろな 能力が あります。|5|3|ability|ability|ひと に は いろいろな のうりょく が あります。|People have many kinds of abilities.
術|ジュツ|—|美術|びじゅつ|🎨|美術の 時間に 絵を かきます。|5|3|art; technique|art|びじゅつ の じかん に え を かきます。|I draw pictures in art class.
職|ショク|—|職業|しょくぎょう|👷|大人に なったら つきたい 職業を 考えます。|5|3|job; occupation|occupation; job|おとな に なったら つきたい しょくぎょう を かんがえます。|I think about what job I want when I grow up.
刊|カン|—|朝刊|ちょうかん|📰|毎朝 朝刊が とどきます。|5|2|publish|morning newspaper|まいあさ ちょうかん が とどきます。|The morning paper arrives every morning.
版|ハン|—|版画|はんが|🖼️|木の 板で 版画を 作ります。|5|2|printing block; edition|woodblock print|き の いた で はんが を つくります。|I make a print with a wooden block.
編|ヘン|あ(む)|編む|あむ|🧣|毛糸で マフラーを 編みます。|5|2|knit; edit|to knit|けいと で マフラー を あみます。|I knit a scarf with yarn.
句|ク|—|句|く|✍️|五・七・五で 句を 作ります。|5|1|phrase; haiku|haiku; phrase|ご しち ご で く を つくります。|I make a haiku in 5-7-5 syllables.
述|ジュツ|の(べる)|述べる|のべる|🗣️|自分の 意見を 述べます。|5|2|state; mention|to state|じぶん の いけん を のべます。|I state my opinion.
規|キ|—|規則|きそく|📏|学校の 規則を 守ります。|5|3|rule; standard|rule|がっこう の きそく を まもります。|I follow the school rules.
則|ソク|—|反則|はんそく|🟥|サッカーで 反則を しては いけません。|5|2|rule; law|foul|サッカー で はんそく を して は いけません。|You must not commit fouls in soccer.
条|ジョウ|—|条約|じょうやく|📜|二つの 国が 条約を 結びます。|5|1|article; clause|treaty|ふたつ の くに が じょうやく を むすびます。|The two countries sign a treaty.
禁|キン|—|禁止|きんし|🚫|ここで 遊ぶのは 禁止です。|5|2|forbid|forbidden|ここ で あそぶ の は きんし です。|Playing here is forbidden.
許|キョ|ゆる(す)|許す|ゆるす|🙆|あやまった 友だちを 許しました。|5|3|permit; forgive|to forgive|あやまった ともだち を ゆるしました。|I forgave my friend who apologized.
罪|ザイ|つみ|罪|つみ|⚖️|人の 物を とると 罪に なります。|5|3|crime; sin|crime|ひと の もの を とる と つみ に なります。|Taking other people's things is a crime.
犯|ハン|おか(す)|犯人|はんにん|🕵️|けいさつが 犯人を 見つけました。|5|3|crime; commit|criminal|けいさつ が はんにん を みつけました。|The police found the criminal.
判|ハン・バン|—|判断|はんだん|🤔|正しいか どうかを 判断します。|5|3|judge; seal|judgment; decision|ただしい か どうか を はんだん します。|I judge whether it is right or not.
弁|ベン|—|弁当|べんとう|🍱|遠足に お弁当を 持って いきます。|5|1|speech; valve|boxed lunch|えんそく に おべんとう を もって いきます。|I take a boxed lunch on the school trip.
証|ショウ|—|証明|しょうめい|📄|正しい ことを 証明します。|5|1|proof|proof|ただしい こと を しょうめい します。|I prove that it is correct.
責|セキ|せ(める)|責任|せきにん|🎖️|係の 仕事に 責任を 持ちます。|5|3|blame; duty|responsibility|かかり の しごと に せきにん を もちます。|I take responsibility for my class job.
任|ニン|まか(せる)・まか(す)|任せる|まかせる|👍|この 仕事は ぼくに 任せて ください。|5|3|duty; entrust|to leave (a task) to|この しごと は ぼく に まかせて ください。|Please leave this job to me.
義|ギ|—|正義|せいぎ|🦸|正義の ヒーローが 町を 守ります。|5|1|justice; meaning|justice|せいぎ の ヒーロー が まち を まもります。|A hero of justice protects the town.
務|ム|つと(める)・つと(まる)|務める|つとめる|🙋|学級委員を 務めます。|5|3|duty; work|to serve as|がっきゅういいん を つとめます。|I serve as class representative.
保|ホ|たも(つ)|保健室|ほけんしつ|🏥|けがを して 保健室に 行きました。|5|1|protect; keep|nurse's office|けが を して ほけんしつ に いきました。|I got hurt and went to the nurse's office.
喜|キ|よろこ(ぶ)|喜ぶ|よろこぶ|🥳|プレゼントを もらって 喜びます。|5|3|rejoice|to be glad|プレゼント を もらって よろこびます。|I am happy to get a present.
快|カイ|こころよ(い)|快晴|かいせい|☀️|今日は 雲の ない 快晴です。|5|2|pleasant|clear sky|きょう は くも の ない かいせい です。|Today is clear with no clouds.
情|ジョウ・セイ|なさ(け)|友情|ゆうじょう|💞|友情を 大切に します。|5|3|feeling; emotion|friendship|ゆうじょう を たいせつ に します。|I value friendship.
志|シ|こころざ(す)・こころざし|志|こころざし|🌟|大きな 志を 持って 勉強します。|5|1|will; ambition|ambition; aim|おおきな こころざし を もって べんきょう します。|I study with big ambitions.
夢|ム|ゆめ|夢|ゆめ|💭|ゆうべ ふしぎな 夢を 見ました。|5|3|dream|dream|ゆうべ ふしぎな ゆめ を みました。|I had a strange dream last night.
謝|シャ|あやま(る)|感謝|かんしゃ|🙏|家族に 感謝の 気持ちを 伝えます。|5|1|thank; apologize|thanks; gratitude|かぞく に かんしゃ の きもち を つたえます。|I tell my family how grateful I am.
賛|サン|—|賛成|さんせい|✋|その 意見に 賛成です。|5|3|agree; praise|agreement|その いけん に さんせい です。|I agree with that opinion.
態|タイ|—|態度|たいど|🧍|話を 聞く 態度が りっぱです。|5|1|attitude; condition|attitude|はなし を きく たいど が りっぱ です。|Your listening attitude is excellent.
性|セイ・ショウ|—|性格|せいかく|😊|弟は 明るい 性格です。|5|3|nature; sex|personality|おとうと は あかるい せいかく です。|My younger brother has a cheerful personality.
格|カク・コウ|—|合格|ごうかく|🎉|テストに 合格しました。|5|3|status; rule|passing (a test)|テスト に ごうかく しました。|I passed the test.
妻|サイ|つま|夫妻|ふさい|👫|となりの 家の 夫妻は なかよしです。|5|3|wife|husband and wife|となり の いえ の ふさい は なかよし です。|The couple next door get along well.
婦|フ|—|夫婦|ふうふ|💑|夫婦で 店を 開いて います。|5|3|woman; wife|married couple|ふうふ で みせ を ひらいて います。|A married couple runs the shop.
居|キョ|い(る)|居間|いま|🛋️|家族で 居間に 集まります。|5|3|be; reside|living room|かぞく で いま に あつまります。|My family gathers in the living room.
留|リュウ・ル|と(める)・と(まる)|留守番|るすばん|🏠|ひとりで 留守番を しました。|5|3|stay; fasten|staying home alone|ひとり で るすばん を しました。|I stayed home alone.
独|ドク|ひと(り)|独り言|ひとりごと|💬|弟が 独り言を 言って います。|5|1|alone; Germany|talking to oneself|おとうと が ひとりごと を いって います。|My younger brother is talking to himself.
築|チク|きず(く)|建築|けんちく|🏗️|大きな ビルを 建築して います。|5|2|build|construction|おおきな ビル を けんちく して います。|They are building a big building.
構|コウ|かま(える)・かま(う)|構える|かまえる|⚾|バットを 構えます。|5|3|set up; posture|to get ready (in a stance)|バット を かまえます。|I get the bat ready.
造|ゾウ|つく(る)|木造|もくぞう|🛖|この 家は 木造です。|5|2|make; build|made of wood|この いえ は もくぞう です。|This house is made of wood.
設|セツ|もう(ける)|設計図|せっけいず|📐|家の 設計図を かきます。|5|2|establish; set up|blueprint|いえ の せっけいず を かきます。|I draw a blueprint of a house.
型|ケイ|かた|型|かた|🧁|ケーキの 型に 生地を 入れます。|5|2|mold; type|mold; pan|ケーキ の かた に きじ を いれます。|I pour the batter into the cake pan.
製|セイ|—|製品|せいひん|🏭|工場で 製品を 作ります。|5|1|manufacture|product|こうじょう で せいひん を つくります。|Products are made in the factory.
精|セイ・ショウ|—|精米|せいまい|🍚|とれた 米を 精米します。|5|3|refined; spirit|rice polishing|とれた こめ を せいまい します。|We polish the harvested rice.
粉|フン|こ・こな|小麦粉|こむぎこ|🍞|小麦粉で パンを 作ります。|5|2|powder; flour|wheat flour|こむぎこ で パン を つくります。|I make bread with flour.
混|コン|ま(じる)・ま(ざる)・ま(ぜる)|混ぜる|まぜる|🥣|たまごと さとうを 混ぜます。|5|2|mix|to mix|たまご と さとう を まぜます。|I mix eggs and sugar.
質|シツ・シチ・チ|—|質問|しつもん|❓|先生に 質問を します。|5|4|quality; question|question|せんせい に しつもん を します。|I ask the teacher a question.
増|ゾウ|ま(す)・ふ(える)・ふ(やす)|増える|ふえる|➕|メダカが 増えました。|5|3|increase|to increase|メダカ が ふえました。|The number of killifish increased.
減|ゲン|へ(る)・へ(らす)|減る|へる|➖|ペットボトルの お茶が 減りました。|5|2|decrease|to decrease|ペットボトル の おちゃ が へりました。|The tea in the plastic bottle has gone down.
再|サイ・サ|ふたた(び)|再び|ふたたび|🔁|再び 同じ 場所に 来ました。|5|2|again|again|ふたたび おなじ ばしょ に きました。|I came to the same place again.
復|フク|—|復習|ふくしゅう|📝|家で 算数の 復習を します。|5|2|return; repeat|review|いえ で さんすう の ふくしゅう を します。|I review math at home.
複|フク|—|複数|ふくすう|🔢|答えが 複数 あります。|5|2|multiple; double|several; plural|こたえ が ふくすう あります。|There are several answers.
移|イ|うつ(る)・うつ(す)|移る|うつる|🪑|前の 席に 移ります。|5|2|move; shift|to move|まえ の せき に うつります。|I move to a seat in front.
往|オウ|—|往復|おうふく|↔️|駅まで 往復 歩きます。|5|1|go; journey|round trip|えき まで おうふく あるきます。|I walk to the station and back.
過|カ|す(ぎる)・す(ごす)・あやま(つ)・あやま(ち)|過ぎる|すぎる|⏰|約束の 時間が 過ぎました。|5|3|pass; excess|to pass (time)|やくそく の じかん が すぎました。|The promised time has passed.
逆|ギャク|さか・さか(らう)|逆立ち|さかだち|🤸|公園で 逆立ちを します。|5|2|reverse; opposite|handstand|こうえん で さかだち を します。|I do a handstand in the park.
迷|メイ|まよ(う)|迷う|まよう|🧭|道に 迷って しまいました。|5|3|lost; puzzled|to get lost|みち に まよって しまいました。|I got lost.
接|セツ|つ(ぐ)|直接|ちょくせつ|🤲|先生に 直接 話します。|5|2|touch; connect|directly|せんせい に ちょくせつ はなします。|I talk to the teacher directly.
張|チョウ|は(る)|張る|はる|⛺|キャンプで テントを 張ります。|5|1|stretch; spread|to put up (a tent)|キャンプ で テント を はります。|We put up a tent at camp.
提|テイ|さ(げる)|提出|ていしゅつ|📥|しゅくだいを 提出します。|5|1|present; hold up|handing in|しゅくだい を ていしゅつ します。|I hand in my homework.
招|ショウ|まね(く)|招待|しょうたい|💌|たんじょう日会に 友だちを 招待します。|5|3|invite|invitation|たんじょうびかい に ともだち を しょうたい します。|I invite my friends to my birthday party.
採|サイ|と(る)|採る|とる|🧺|山で 木の実を 採ります。|5|2|pick; gather|to pick|やま で きのみ を とります。|I pick nuts and berries in the mountains.
検|ケン|—|検査|けんさ|🩺|病院で 目の 検査を します。|5|1|inspect|examination; checkup|びょういん で め の けんさ を します。|I have my eyes checked at the hospital.
査|サ|—|調査|ちょうさ|🔍|川の 水を 調査します。|5|2|investigate|survey; investigation|かわ の みず を ちょうさ します。|We investigate the river water.
測|ソク|はか(る)|測る|はかる|📏|ものさしで 長さを 測ります。|5|2|measure|to measure|ものさし で ながさ を はかります。|I measure the length with a ruler.
比|ヒ|くら(べる)|比べる|くらべる|⚖️|二つの 重さを 比べます。|5|2|compare; ratio|to compare|ふたつ の おもさ を くらべます。|I compare the weights of the two.
率|ソツ・リツ|ひき(いる)|百分率|ひゃくぶんりつ|🥧|わりあいを 百分率で 表します。|5|1|rate; ratio|percentage|わりあい を ひゃくぶんりつ で あらわします。|I show the ratio as a percentage.
均|キン|—|平均|へいきん|📊|三回の テストの 平均を 計算します。|5|2|even; equal|average|さんかい の テスト の へいきん を けいさん します。|I calculate the average of three tests.
永|エイ|なが(い)|永遠|えいえん|♾️|永遠に 友だちで いようね。|5|2|eternal; long|forever|えいえん に ともだち で いよう ね。|Let's be friends forever.
久|キュウ・ク|ひさ(しい)|久しぶり|ひさしぶり|👋|久しぶりに 友だちに 会いました。|5|2|long time|for the first time in a long while|ひさしぶり に ともだち に あいました。|I saw my friend for the first time in a long time.
旧|キュウ|—|旧校舎|きゅうこうしゃ|🏚️|旧校舎は 木で できて います。|5|2|old; former|old school building|きゅうこうしゃ は き で できて います。|The old school building is made of wood.
紀|キ|—|世紀|せいき|🕰️|今は 二十一世紀です。|5|1|record; era|century|いま は にじゅういっせいき です。|It is now the 21st century.
常|ジョウ|つね・とこ|常に|つねに|🔆|常に 安全に 気を つけます。|5|3|always; usual|always|つねに あんぜん に き を つけます。|I always pay attention to safety.
故|コ|ゆえ|事故|じこ|🚧|車の 事故に 気を つけましょう。|5|1|reason; accident|accident|くるま の じこ に き を つけましょう。|Let's be careful about car accidents.
因|イン|よ(る)|原因|げんいん|🔎|かぜの 原因を 調べます。|5|3|cause|cause|かぜ の げんいん を しらべます。|We look into the cause of the cold.
破|ハ|やぶ(る)・やぶ(れる)|破れる|やぶれる|👖|ズボンが 破れました。|5|3|tear; break|to tear|ズボン が やぶれました。|My pants ripped.
暴|ボウ・バク|あば(く)・あば(れる)|暴れる|あばれる|🐂|牛が 暴れて います。|5|2|violent; rough|to go wild|うし が あばれて います。|The cow is going wild.
燃|ネン|も(える)・も(やす)・も(す)|燃える|もえる|🔥|たき火が 燃えて います。|5|2|burn|to burn|たきび が もえて います。|The bonfire is burning.
衛|エイ|—|衛生|えいせい|🧼|手を あらって 衛生に 気を つけます。|5|1|protect; defend|hygiene|て を あらって えいせい に き を つけます。|I wash my hands to stay clean and healthy.
潔|ケツ|いさぎよ(い)|清潔|せいけつ|✨|つめを 切って 清潔に します。|5|1|clean; pure|clean|つめ を きって せいけつ に します。|I cut my nails to keep clean.
毒|ドク|—|毒|どく|🍄|この キノコには 毒が あります。|5|2|poison|poison|この キノコ に は どく が あります。|This mushroom is poisonous.
殺|サツ・サイ・セツ|ころ(す)|殺虫ざい|さっちゅうざい|🦟|殺虫ざいで 虫を 追いはらいます。|5|3|kill|insecticide|さっちゅうざい で むし を おいはらいます。|We drive away insects with bug spray.
効|コウ|き(く)|効く|きく|💊|この 薬は よく 効きます。|5|2|effect; work|to work (be effective)|この くすり は よく ききます。|This medicine works well.
航|コウ|—|航海|こうかい|⛵|船で 航海に 出ます。|5|2|sail; voyage|voyage|ふね で こうかい に でます。|We set out on a voyage by ship.
停|テイ|—|停止|ていし|🛑|赤しんごうで 車が 停止します。|5|2|stop|stop|あかしんごう で くるま が ていし します。|Cars stop at a red light.
導|ドウ|みちび(く)|指導|しどう|📣|先生が 水泳の 指導を します。|5|2|guide; lead|coaching; teaching|せんせい が すいえい の しどう を します。|The teacher coaches swimming.
断|ダン|た(つ)・ことわ(る)|横断歩道|おうだんほどう|🚸|横断歩道を わたります。|5|3|cut off; decide|crosswalk|おうだんほどう を わたります。|I cross at the crosswalk.
経|ケイ・キョウ|へ(る)|経験|けいけん|🧗|はじめての 経験を しました。|5|3|pass through; manage|experience|はじめて の けいけん を しました。|I had a new experience.
演|エン|—|演じる|えんじる|🎭|げきで 王様の 役を 演じます。|5|3|perform|to act; to play (a role)|げき で おうさま の やく を えんじます。|I play the role of the king in a play.
興|コウ・キョウ|おこ(る)・おこ(す)|興味|きょうみ|👀|虫に 興味が あります。|5|1|interest; rise|interest|むし に きょうみ が あります。|I am interested in insects.
賞|ショウ|—|賞|しょう|🏆|作文で 賞を もらいました。|5|2|prize|prize|さくぶん で しょう を もらいました。|I won a prize for my essay.
団|ダン・トン|—|合唱団|がっしょうだん|🎶|合唱団で 歌います。|5|2|group|chorus group|がっしょうだん で うたいます。|I sing in a chorus group.
勢|セイ|いきお(い)|大勢|おおぜい|👨‍👩‍👧‍👦|会場に 大勢の 人が 来ました。|5|2|force; many|a large number of people|かいじょう に おおぜい の ひと が きました。|A lot of people came to the hall.
報|ホウ|むく(いる)|天気予報|てんきよほう|🌦️|天気予報で 明日は 雨と 言って いました。|5|3|report; news|weather forecast|てんきよほう で あした は あめ と いって いました。|The weather forecast said it will rain tomorrow.
告|コク|つ(げる)|報告|ほうこく|📢|先生に 結果を 報告します。|5|3|tell; announce|report|せんせい に けっか を ほうこく します。|I report the results to the teacher.
示|ジ・シ|しめ(す)|示す|しめす|👉|地図で 駅の 場所を 示します。|5|3|show; indicate|to show; to point out|ちず で えき の ばしょ を しめします。|I show where the station is on the map.
評|ヒョウ|—|評判|ひょうばん|⭐|この 店の パンは 評判です。|5|1|evaluate; review|reputation|この みせ の パン は ひょうばん です。|This shop's bread is popular.
応|オウ|こた(える)|反応|はんのう|🐶|名前を よぶと 犬が 反応しました。|5|1|respond|reaction|なまえ を よぶ と いぬ が はんのう しました。|The dog reacted when I called its name.
可|カ|—|可能|かのう|👌|この 計画は 可能です。|5|2|possible; approve|possible|この けいかく は かのう です。|This plan is possible.
仮|カ・ケ|かり|仮面|かめん|🥸|お祭りで 仮面を つけます。|5|1|temporary; fake|mask|おまつり で かめん を つけます。|I wear a mask at the festival.
確|カク|たし(か)・たし(かめる)|確かめる|たしかめる|✅|答えを もう一度 確かめます。|5|3|certain; confirm|to check|こたえ を もういちど たしかめます。|I check my answer once more.
似|ジ|に(る)|似る|にる|👯|わたしは 母に 似て います。|5|3|resemble|to look like|わたし は はは に にて います。|I look like my mother.
現|ゲン|あらわ(れる)・あらわ(す)|現れる|あらわれる|🌈|雨の あとに にじが 現れました。|5|3|appear; present|to appear|あめ の あと に にじ が あらわれました。|A rainbow appeared after the rain.
準|ジュン|—|準備|じゅんび|🎒|遠足の 準備を します。|5|2|standard; prepare|preparation|えんそく の じゅんび を します。|I get ready for the school trip.
備|ビ|そな(える)・そな(わる)|備える|そなえる|🔦|大雨に 備えて 水を 用意します。|5|3|prepare|to prepare|おおあめ に そなえて みず を ようい します。|We store water to prepare for heavy rain.
適|テキ|—|適切|てきせつ|🎯|場面に あう 適切な ことばを えらびます。|5|3|suitable|suitable; appropriate|ばめん に あう てきせつな ことば を えらびます。|I choose words that suit the situation.
慣|カン|な(れる)・な(らす)|慣れる|なれる|🙂|新しい 学校に 慣れました。|5|3|get used to|to get used to|あたらしい がっこう に なれました。|I got used to my new school.
解|カイ・ゲ|と(く)・と(かす)・と(ける)|解く|とく|✏️|算数の 問題を 解きます。|5|3|solve; untie|to solve|さんすう の もんだい を ときます。|I solve math problems.
囲|イ|かこ(む)・かこ(う)|囲む|かこむ|⭕|みんなで テーブルを 囲みます。|5|2|surround|to surround|みんな で テーブル を かこみます。|We all sit around the table.
限|ゲン|かぎ(る)|期限|きげん|📅|図書館の 本を 期限までに 返します。|5|3|limit|deadline|としょかん の ほん を きげん まで に かえします。|I return library books by the due date.
際|サイ|きわ|国際|こくさい|🌐|国際交流の 会に 行きました。|5|3|occasion; edge|international|こくさいこうりゅう の かい に いきました。|I went to an international exchange event.
属|ゾク|—|金属|きんぞく|🔩|鉄や 銀は 金属です。|5|1|belong; genus|metal|てつ や ぎん は きんぞく です。|Iron and silver are metals.
支|シ|ささ(える)|支える|ささえる|🪜|はしごを 下で 支えます。|5|3|support; branch|to support|はしご を した で ささえます。|I hold the ladder steady from below.
圧|アツ|—|気圧|きあつ|🎈|山の 上は 気圧が 低いです。|5|2|pressure|air pressure|やま の うえ は きあつ が ひくい です。|The air pressure is low at the top of a mountain.
厚|コウ|あつ(い)|厚い|あつい|📚|厚い 本を 読みました。|5|2|thick|thick|あつい ほん を よみました。|I read a thick book.
雑|ザツ・ゾウ|—|雑草|ざっそう|🌱|庭の 雑草を ぬきます。|5|3|mixed; rough|weeds|にわ の ざっそう を ぬきます。|I pull weeds in the garden.
貧|ヒン・ビン|まず(しい)|貧しい|まずしい|🥖|昔は 貧しい 家が 多かったです。|5|3|poor|poor|むかし は まずしい いえ が おおかった です。|Long ago there were many poor families.
非|ヒ|—|非常口|ひじょうぐち|🚪|火事の ときは 非常口から にげます。|5|3|non-; wrong|emergency exit|かじ の とき は ひじょうぐち から にげます。|In a fire, we escape through the emergency exit.
絶|ゼツ|た(える)・た(やす)・た(つ)|絶対|ぜったい|❗|絶対に あきらめません。|5|3|cut off; absolutely|absolutely|ぜったい に あきらめません。|I will never give up.
基|キ|もと・もとい|基本|きほん|🧱|なわとびの 基本を 練習します。|5|1|basis; foundation|basics|なわとび の きほん を れんしゅう します。|I practice the basics of jump rope.
件|ケン|—|用件|ようけん|☎️|電話の 用件を メモします。|5|3|matter; case|business; purpose|でんわ の ようけん を メモ します。|I write down what the phone call was about.
個|コ|—|個|こ|🍎|りんごが 三個 あります。|5|2|individual; counter for things|piece (counter)|りんご が さんこ あります。|There are three apples.
在|ザイ|あ(る)|現在|げんざい|🕙|現在の 時こくは 十時です。|5|3|exist; be in|the present|げんざい の じこく は じゅうじ です。|The time now is ten o'clock.
状|ジョウ|—|年賀状|ねんがじょう|📮|お正月に 年賀状が とどきます。|5|3|form; letter|New Year's card|おしょうがつ に ねんがじょう が とどきます。|New Year's cards arrive at New Year's.
寄|キ|よ(る)・よ(せる)|寄る|よる|🚶|帰りに 本屋に 寄ります。|5|3|stop by; approach|to drop by|かえり に ほんや に よります。|I stop by the bookstore on the way home.
余|ヨ|あま(る)・あま(す)|余る|あまる|🍪|クッキーが 二まい 余りました。|5|3|extra; remain|to be left over|クッキー が にまい あまりました。|Two cookies were left over.
容|ヨウ|—|内容|ないよう|📖|本の 内容を 友だちに 話します。|5|3|contain; form|content|ほん の ないよう を ともだち に はなします。|I tell my friend what the book is about.
序|ジョ|—|順序|じゅんじょ|➡️|順序よく ならびます。|5|1|order; beginning|order; sequence|じゅんじょ よく ならびます。|We line up in good order.
略|リャク|—|省略|しょうりゃく|✂️|くわしい 説明は 省略します。|5|2|abbreviate; omit|leaving out|くわしい せつめい は しょうりゃく します。|I will skip the detailed explanation.
程|テイ|ほど|程度|ていど|🌡️|学校まで 十分 程度で 着きます。|5|3|degree; extent|about; degree|がっこう まで じゅっぷん ていど で つきます。|It takes about ten minutes to get to school.
胃|イ|—|胃|い|🫃|食べた 物は 胃に 入ります。|6|2|stomach|stomach|たべた もの は い に はいります。|The food we eat goes into the stomach.
腸|チョウ|—|大腸|だいちょう|🌀|食べ物は 胃から 腸へ 進みます。|6|1|intestines|large intestine|たべもの は い から ちょう へ すすみます。|Food moves from the stomach to the intestines.
肺|ハイ|—|肺|はい|🫁|大きく 息を すって 肺に 空気を 入れます。|6|1|lungs|lungs|おおきく いき を すって はい に くうき を いれます。|I breathe in deeply and fill my lungs with air.
脳|ノウ|—|脳|のう|🧠|脳は 体に 命令を 出します。|6|2|brain|brain|のう は からだ に めいれい を だします。|The brain gives orders to the body.
臓|ゾウ|—|心臓|しんぞう|❤️|心臓が どきどき 動いて います。|6|2|internal organ|heart|しんぞう が どきどき うごいて います。|My heart is pounding.
骨|コツ|ほね|骨|ほね|🦴|魚を 食べて 骨を じょうぶに します。|6|2|bone|bone|さかな を たべて ほね を じょうぶ に します。|I eat fish to make my bones strong.
筋|キン|すじ|筋肉|きんにく|💪|運動を して 筋肉を きたえます。|6|1|muscle; line|muscle|うんどう を して きんにく を きたえます。|I exercise to build my muscles.
背|ハイ|せ・せい・そむ(く)・そむ(ける)|背中|せなか|🧍|お父さんの 背中は 大きいです。|6|3|back; height|back|おとうさん の せなか は おおきい です。|My father's back is big.
腹|フク|はら|満腹|まんぷく|😋|ごはんを 食べて 満腹に なりました。|6|3|belly|full stomach|ごはん を たべて まんぷく に なりました。|I ate and became full.
胸|キョウ|むね・むな|胸|むね|😤|胸を はって 歩きます。|6|2|chest|chest|むね を はって あるきます。|I walk with my chest out.
舌|ゼツ|した|舌|した|👅|あつい スープで 舌を やけどしました。|6|1|tongue|tongue|あつい スープ で した を やけど しました。|I burned my tongue on hot soup.
乳|ニュウ|ちち・ち|牛乳|ぎゅうにゅう|🥛|毎朝 牛乳を 飲みます。|6|2|milk; breast|milk|まいあさ ぎゅうにゅう を のみます。|I drink milk every morning.
吸|キュウ|す(う)|吸う|すう|😮‍💨|森で 大きく 息を 吸います。|6|3|breathe in; suck|to breathe in|もり で おおきく いき を すいます。|I take a deep breath in the forest.
呼|コ|よ(ぶ)|呼ぶ|よぶ|📣|友だちの 名前を 呼びます。|6|3|call; breathe out|to call|ともだち の なまえ を よびます。|I call my friend's name.
視|シ|—|視力|しりょく|👓|学校で 視力を 調べます。|6|1|look; view|eyesight|がっこう で しりょく を しらべます。|We have our eyesight checked at school.
看|カン|—|看護師|かんごし|👩‍⚕️|看護師さんが 傷の 手当てを して くれます。|6|1|watch over|nurse|かんごしさん が きず の てあて を して くれます。|The nurse treats my wound.
傷|ショウ|きず・いた(む)・いた(める)|傷|きず|🩹|ひざの 傷に ばんそうこうを はります。|6|1|wound|wound; cut|ひざ の きず に ばんそうこう を はります。|I put a bandage on the cut on my knee.
痛|ツウ|いた(い)・いた(む)・いた(める)|痛い|いたい|🤕|ころんで ひざが 痛いです。|6|3|pain; painful|painful|ころんで ひざ が いたい です。|I fell down and my knee hurts.
障|ショウ|さわ(る)|故障|こしょう|🔧|テレビが 故障しました。|6|1|hinder; obstacle|breakdown|テレビ が こしょう しました。|The TV broke down.
補|ホ|おぎな(う)|補う|おぎなう|➕|足りない ところを 補います。|6|2|supplement; make up|to make up for|たりない ところ を おぎないます。|I make up for what is missing.
宇|ウ|—|宇宙|うちゅう|🚀|ロケットが 宇宙へ 向かいます。|6|2|eaves; universe|outer space|ロケット が うちゅう へ むかいます。|A rocket heads to outer space.
宙|チュウ|—|宙返り|ちゅうがえり|🤸|てつぼうで 宙返りを します。|6|1|midair; space|somersault|てつぼう で ちゅうがえり を します。|I do a flip on the horizontal bar.
磁|ジ|—|磁石|じしゃく|🧲|磁石に 鉄が つきます。|6|1|magnet|magnet|じしゃく に てつ が つきます。|Iron sticks to a magnet.
針|シン|はり|方位磁針|ほういじしん|🧭|方位磁針で 北を 調べます。|6|2|needle|compass|ほういじしん で きた を しらべます。|I find north with a compass.
砂|サ・シャ|すな|砂|すな|🏖️|磁石を 砂に 近づけると 砂鉄が つきます。|6|2|sand|sand|じしゃく を すな に ちかづける と さてつ が つきます。|When you bring a magnet near sand, iron sand sticks to it.
泉|セン|いずみ|温泉|おんせん|♨️|家族で 温泉に 行きました。|6|2|spring (water)|hot spring|かぞく で おんせん に いきました。|My family went to a hot spring.
源|ゲン|みなもと|水源|すいげん|🏞️|この 川の 水源は 山の 中に あります。|6|1|source; origin|water source|この かわ の すいげん は やま の なか に あります。|The source of this river is in the mountains.
潮|チョウ|しお|潮|しお|🌊|潮が ひいて 貝が 見えます。|6|1|tide|tide|しお が ひいて かい が みえます。|The tide goes out and you can see shellfish.
穴|ケツ|あな|穴|あな|🕳️|ねずみが 穴に かくれました。|6|1|hole|hole|ねずみ が あな に かくれました。|A mouse hid in a hole.
灰|カイ|はい|灰|はい|🔥|たき火の あとに 灰が のこりました。|6|2|ash|ash|たきび の あと に はい が のこりました。|Ash was left after the bonfire.
樹|ジュ|—|樹木|じゅもく|🌳|公園の 樹木を 大切に します。|6|1|tree|trees|こうえん の じゅもく を たいせつ に します。|We take care of the trees in the park.
株|—|かぶ|切り株|きりかぶ|🪵|切り株に すわって 休みます。|6|1|stump; stock|tree stump|きりかぶ に すわって やすみます。|I sit on a tree stump and rest.
蚕|サン|かいこ|蚕|かいこ|🐛|蚕が くわの 葉を 食べます。|6|1|silkworm|silkworm|かいこ が くわ の ^は を たべます。|Silkworms eat mulberry leaves.
絹|ケン|きぬ|絹|きぬ|🧣|蚕の まゆから 絹の 糸を つくります。|6|1|silk|silk|かいこ の まゆ から きぬ の いと を つくります。|Silk thread is made from silkworm cocoons.
卵|ラン|たまご|卵|たまご|🥚|にわとりが 卵を うみました。|6|2|egg|egg|にわとり が たまご を うみました。|The hen laid an egg.
穀|コク|—|穀物|こくもつ|🌾|米や 麦は 穀物です。|6|1|grain|grain|こめ や むぎ は こくもつ です。|Rice and wheat are grains.
俵|ヒョウ|たわら|米俵|こめだわら|🍙|米俵を 運びます。|6|1|straw bag|straw bag of rice|こめだわら を はこびます。|I carry a straw bag of rice.
糖|トウ|—|砂糖|さとう|🍬|コーヒーに 砂糖を 入れます。|6|1|sugar|sugar|コーヒー に さとう を いれます。|I put sugar in coffee.
蒸|ジョウ|む(す)・む(れる)・む(らす)|蒸す|むす|🍠|さつまいもを 蒸します。|6|2|steam|to steam|さつまいも を むします。|I steam sweet potatoes.
熟|ジュク|う(れる)|熟す|じゅくす|🍅|トマトが 赤く 熟しました。|6|1|ripen|to ripen|トマト が あかく じゅくしました。|The tomatoes turned red and ripe.
洗|セン|あら(う)|洗う|あらう|🧼|ごはんの 前に 手を 洗います。|6|3|wash|to wash|ごはん の まえ に て を あらいます。|I wash my hands before eating.
干|カン|ほ(す)・ひ(る)|干す|ほす|👕|洗った 服を 外に 干します。|6|2|dry|to hang out to dry|あらった ふく を そと に ほします。|I hang the washed clothes outside to dry.
染|セン|そ(める)・そ(まる)・し(みる)・し(み)|染める|そめる|🎨|白い 布を 青く 染めます。|6|1|dye|to dye|しろい ぬの を あおく そめます。|I dye white cloth blue.
装|ソウ・ショウ|よそお(う)|服装|ふくそう|👔|遠足の 服装を 決めます。|6|2|dress; equip|clothes; outfit|えんそく の ふくそう を きめます。|I decide what to wear on the school trip.
裏|リ|うら|裏|うら|🔄|紙の 裏に 名前を 書きます。|6|2|back side|back side|かみ の うら に なまえ を かきます。|I write my name on the back of the paper.
憲|ケン|—|憲法|けんぽう|📜|国の いちばん 大切な きまりは 憲法です。|6|1|constitution|constitution|くに の いちばん たいせつな きまり は けんぽう です。|A country's most important rules are its constitution.
権|ケン・ゴン|—|権利|けんり|✋|だれにでも 学ぶ 権利が あります。|6|3|right; power|right|だれ に でも まなぶ けんり が あります。|Everyone has the right to learn.
党|トウ|—|政党|せいとう|🗳️|選挙で 政党の 考えを 聞きます。|6|2|political party|political party|せんきょ で せいとう の かんがえ を ききます。|We hear the ideas of political parties during an election.
閣|カク|—|内閣|ないかく|🏛️|内閣が 国の 仕事を 進めます。|6|1|cabinet|the Cabinet|ないかく が くに の しごと を すすめます。|The Cabinet carries out the nation's work.
庁|チョウ|—|県庁|けんちょう|🏢|社会科見学で 県庁へ 行きました。|6|2|government office|prefectural office|しゃかいかけんがく で けんちょう へ いきました。|We went to the prefectural office on a social studies field trip.
裁|サイ|た(つ)・さば(く)|裁判所|さいばんしょ|⚖️|裁判所で 正しいか どうかを 決めます。|6|1|judge; cut cloth|courthouse|さいばんしょ で ただしい か どうか を きめます。|The court decides whether something is right or wrong.
衆|シュウ・シュ|—|衆議院|しゅうぎいん|🏤|国会には 衆議院と 参議院が あります。|6|1|crowd; masses|House of Representatives|こっかい に は しゅうぎいん と さんぎいん が あります。|The Diet has the House of Representatives and the House of Councillors.
署|ショ|—|消防署|しょうぼうしょ|🚒|消防署の 見学に 行きました。|6|2|office; signature|fire station|しょうぼうしょ の けんがく に いきました。|We visited the fire station.
律|リツ・リチ|—|法律|ほうりつ|📕|国会で 法律を 決めます。|6|2|law; rhythm|law|こっかい で ほうりつ を きめます。|Laws are made in the Diet.
盟|メイ|—|加盟|かめい|🤝|日本は 国連に 加盟して います。|6|1|alliance|joining (an organization)|*にほん は こくれん に かめい して います。|Japan is a member of the United Nations.
皇|コウ・オウ|—|天皇|てんのう|🏰|天皇は 日本の 国の しょうちょうです。|6|1|emperor|Emperor|てんのう は *にほん の くに の しょうちょう です。|The Emperor is the symbol of Japan.
后|コウ|—|皇后|こうごう|👑|天皇と 皇后が 国の 行事に 出られます。|6|1|empress|Empress|てんのう と こうごう が くに の ぎょうじ に でられます。|The Emperor and Empress attend national events.
陛|ヘイ|—|陛下|へいか|🎌|天皇陛下が 外国へ 行かれます。|6|1|majesty|His Majesty|てんのうへいか が がいこく へ いかれます。|His Majesty the Emperor visits a foreign country.
拝|ハイ|おが(む)|拝む|おがむ|🙏|神社で 手を 合わせて 拝みます。|6|2|worship; pray|to pray|じんじゃ で て を あわせて おがみます。|I put my hands together and pray at the shrine.
宝|ホウ|たから|宝物|たからもの|💎|この 絵は 家の 宝物です。|6|2|treasure|treasure|この え は いえ の たからもの です。|This picture is our family treasure.
将|ショウ|—|将軍|しょうぐん|🏯|徳川家康は 幕府を 開き 将軍に なりました。|6|2|general; future|shogun|*とくがわ *いえやす は ばくふ を ひらき しょうぐん に なりました。|Tokugawa Ieyasu set up a shogunate and became shogun.
幕|マク・バク|—|幕府|ばくふ|🎏|武士の 政治の 中心が 幕府です。|6|1|curtain; shogunate|shogunate|ぶし の せいじ の ちゅうしん が ばくふ です。|The shogunate was the center of samurai government.
宗|シュウ・ソウ|—|宗教|しゅうきょう|⛩️|世界には いろいろな 宗教が あります。|6|1|religion; sect|religion|せかい に は いろいろな しゅうきょう が あります。|There are many religions in the world.
革|カク|かわ|革|かわ|👞|牛の 革で くつを 作ります。|6|2|leather; reform|leather|うし の かわ で くつ を つくります。|Shoes are made from cowhide leather.
亡|ボウ・モウ|な(い)|亡くなる|なくなる|🕯️|幕府の 将軍が 亡くなりました。|6|3|die; perish|to pass away|ばくふ の しょうぐん が なくなりました。|The shogun of the shogunate passed away.
銭|セン|ぜに|銭|せん|🪙|むかしは お金の 単位に 銭を 使いました。|6|1|coin; sen|sen (old money unit)|むかし は おかね の たんい に せん を つかいました。|Long ago, the sen was used as a unit of money.
券|ケン|—|乗車券|じょうしゃけん|🎫|駅で 乗車券を 買います。|6|2|ticket|train ticket|えき で じょうしゃけん を かいます。|I buy a ticket at the station.
賃|チン|—|運賃|うんちん|🚌|バスの 運賃を はらいます。|6|1|fare; wages|fare|バス の うんちん を はらいます。|I pay the bus fare.
預|ヨ|あず(ける)・あず(かる)|預ける|あずける|🏦|お年玉を 銀行に 預けます。|6|2|deposit; leave with|to deposit|おとしだま を ぎんこう に あずけます。|I put my New Year's money in the bank.
済|サイ|す(む)・す(ます)|済む|すむ|✅|宿題が 早く 済みました。|6|3|finish; settle|to be finished|しゅくだい が はやく すみました。|I finished my homework early.
郵|ユウ|—|郵便|ゆうびん|📮|郵便で 手紙を 送ります。|6|2|mail|mail|ゆうびん で てがみ を おくります。|I send a letter by mail.
届|—|とど(ける)・とど(く)|届く|とどく|📬|おばあちゃんから 荷物が 届きました。|6|2|deliver; reach|to arrive|おばあちゃん から にもつ が とどきました。|A package arrived from Grandma.
誌|シ|—|雑誌|ざっし|📰|本屋で 雑誌を 買います。|6|2|magazine; record|magazine|ほんや で ざっし を かいます。|I buy a magazine at the bookstore.
冊|サツ・サク|—|二冊|にさつ|📚|図書室で 本を 二冊 かりました。|6|2|counter for books|two (books)|としょしつ で ほん を にさつ かりました。|I borrowed two books from the library.
訳|ヤク|わけ|通訳|つうやく|🗣️|外国の 人の 話を 通訳します。|6|1|translate; reason|interpreting|がいこく の ひと の はなし を つうやく します。|I interpret what a foreign person says.
詞|シ|—|歌詞|かし|🎵|歌の 歌詞を おぼえます。|6|2|words; part of speech|lyrics|うた の かし を おぼえます。|I learn the lyrics of a song.
俳|ハイ|—|俳句|はいく|✍️|季節の ことばを 入れて 俳句を 作ります。|6|1|haiku; actor|haiku|きせつ の ことば を いれて はいく を つくります。|I write a haiku with a season word in it.
朗|ロウ|ほが(らか)|朗読|ろうどく|📖|国語の 時間に 詩を 朗読します。|6|1|clear; cheerful|reading aloud|こくご の じかん に し を ろうどく します。|I read a poem aloud in Japanese class.
論|ロン|—|討論|とうろん|💬|二つの 考えに 分かれて 討論します。|6|3|argument; theory|debate|ふたつ の かんがえ に わかれて とうろん します。|We split into two sides and debate.
討|トウ|う(つ)|検討|けんとう|🤔|みんなで 計画を 検討します。|6|1|discuss; attack|consideration; discussion|みんな で けいかく を けんとう します。|We all think over the plan.
批|ヒ|—|批判|ひはん|👎|人を 批判する ときは ことばに 気を つけます。|6|1|criticize|criticism|ひと を ひはん する とき は ことば に き を つけます。|I choose my words carefully when I criticize someone.
宣|セン|—|宣言|せんげん|🙋|運動会で 選手 宣言を します。|6|1|announce|declaration; oath|うんどうかい で せんしゅ せんげん を します。|I give the athletes' oath at sports day.
否|ヒ|いな|否定|ひてい|🙅|友だちの 意見を すぐに 否定しないように します。|6|3|deny; no|denial|ともだち の いけん を すぐ に ひてい しない よう に します。|I try not to reject my friends' ideas right away.
認|ニン|みと(める)|認める|みとめる|🙆|自分の まちがいを 認めます。|6|3|admit; recognize|to admit|じぶん の まちがい を みとめます。|I admit my mistake.
承|ショウ|うけたまわ(る)|承知|しょうち|👌|その たのみを 承知しました。|6|2|agree; accept|understanding; agreeing|その たのみ を しょうち しました。|I agreed to that request.
私|シ|わたくし・わたし|私|わたし|🙋‍♀️|私は 六年生です。|6|4|I; private|I; me|わたし は ろくねんせい です。|I am a sixth grader.
宅|タク|—|自宅|じたく|🏠|学校から 自宅に 帰ります。|6|3|home; house|one's home|がっこう から じたく に かえります。|I go home from school.
窓|ソウ|まど|窓|まど|🪟|教室の 窓を 開けます。|6|3|window|window|きょうしつ の まど を あけます。|I open the classroom window.
机|キ|つくえ|机|つくえ|🪑|机の 上を きれいに します。|6|2|desk|desk|つくえ の うえ を きれい に します。|I clean the top of my desk.
片|ヘン|かた|片づける|かたづける|🧹|使った 道具を 片づけます。|6|2|one side; piece|to tidy up|つかった どうぐ を かたづけます。|I put away the tools I used.
寸|スン|—|寸法|すんぽう|📏|服の 寸法を はかります。|6|1|small measure; sun (unit)|measurements|ふく の すんぽう を はかります。|I measure the size of the clothes.
尺|シャク|—|尺八|しゃくはち|🎶|むかしの 楽器 尺八を ふきます。|6|1|shaku (unit); measure|shakuhachi (bamboo flute)|むかし の がっき しゃくはち を ふきます。|I play the shakuhachi, an old instrument.
枚|マイ|—|一枚|いちまい|📄|紙を 一枚 ください。|6|2|counter for flat things|one sheet|かみ を いちまい ください。|Please give me one sheet of paper.
段|ダン|—|階段|かいだん|🪜|階段を 一段ずつ 上ります。|6|3|step; stage|stairs|かいだん を いちだん ずつ のぼります。|I climb the stairs one step at a time.
層|ソウ|—|地層|ちそう|🪨|がけに しまもようの 地層が 見えます。|6|2|layer|stratum (rock layers)|がけ に しまもよう の ちそう が みえます。|You can see striped rock layers on the cliff.
恩|オン|—|恩人|おんじん|🎁|先生は ぼくの 恩人です。|6|1|kindness; debt of gratitude|someone you owe a lot to|せんせい は ぼく の おんじん です。|My teacher is someone I owe so much to.
敬|ケイ|うやま(う)|敬語|けいご|🙇|目上の 人には 敬語を 使います。|6|2|respect|polite language|めうえ の ひと に は けいご を つかいます。|I use polite language with older people.
尊|ソン|たっと(い)・とうと(い)・たっと(ぶ)・とうと(ぶ)|尊敬|そんけい|🌟|ぼくは 野球の 選手を 尊敬して います。|6|2|respect; precious|respect|ぼく は やきゅう の せんしゅ を そんけい して います。|I look up to that baseball player.
忠|チュウ|—|忠実|ちゅうじつ|🐕|犬は 主人に 忠実です。|6|1|loyalty|faithful; loyal|いぬ は しゅじん に ちゅうじつ です。|Dogs are loyal to their owners.
孝|コウ|—|親孝行|おやこうこう|💐|親孝行を して 母を 助けます。|6|1|filial piety|being good to one's parents|おやこうこう を して はは を たすけます。|I am good to my parents and help my mother.
仁|ジン・ニ|—|仁王|におう|🛕|お寺の 門に 仁王が 立って います。|6|1|kindness; virtue|Nio (temple guardian)|おてら の もん に におう が たって います。|Guardian statues stand at the temple gate.
誠|セイ|まこと|誠実|せいじつ|🫶|約束を 守る 誠実な 人に なりたいです。|6|1|sincerity|sincere; honest|やくそく を まもる せいじつな ひと に なりたい です。|I want to be an honest person who keeps promises.
善|ゼン|よ(い)|善意|ぜんい|😊|善意で 道を 教えて あげました。|6|1|good; virtue|goodwill; kindness|ぜんい で みち を おしえて あげました。|I kindly showed someone the way.
聖|セイ|—|聖火|せいか|🔥|オリンピックの 聖火が 運ばれます。|6|1|holy|sacred flame|*オリンピック の せいか が はこばれます。|The Olympic torch is carried.
優|ユウ|やさ(しい)・すぐ(れる)|優しい|やさしい|🥰|小さい 子に 優しく します。|6|3|gentle; excellent|kind; gentle|ちいさい こ に やさしく します。|I am kind to little children.
奮|フン|ふる(う)|興奮|こうふん|🤩|試合に 勝って 興奮しました。|6|1|stir up; excite|excitement|しあい に かって こうふん しました。|We won the game and got excited.
激|ゲキ|はげ(しい)|感激|かんげき|😭|すてきな 話に 感激しました。|6|1|violent; intense|being deeply moved|すてきな はなし に かんげき しました。|I was deeply moved by the wonderful story.
困|コン|こま(る)|困る|こまる|😥|かさを 忘れて 困りました。|6|3|trouble|to be in trouble|かさ を わすれて こまりました。|I forgot my umbrella and was in trouble.
乱|ラン|みだ(れる)・みだ(す)|乱れる|みだれる|💨|強い 風で かみの 毛が 乱れました。|6|2|disorder|to be messed up|つよい かぜ で かみ の け が みだれました。|The strong wind messed up my hair.
忘|ボウ|わす(れる)|忘れる|わすれる|❓|宿題を 忘れないように します。|6|3|forget|to forget|しゅくだい を わすれない よう に します。|I try not to forget my homework.
晩|バン|—|今晩|こんばん|🌙|今晩は カレーです。|6|3|evening; night|tonight|こんばん は カレー です。|We are having curry tonight.
暮|ボ|く(れる)・く(らす)|夕暮れ|ゆうぐれ|🌇|夕暮れの 空が 赤く なりました。|6|3|live; evening|dusk|ゆうぐれ の そら が あかく なりました。|The evening sky turned red.
翌|ヨク|—|翌日|よくじつ|📅|遠足の 翌日は 休みです。|6|2|next (day, year)|the next day|えんそく の よくじつ は やすみ です。|The day after the school trip is a holiday.
延|エン|の(びる)・の(べる)・の(ばす)|延期|えんき|☔|雨で 運動会が 延期に なりました。|6|2|extend; postpone|postponement|あめ で うんどうかい が えんき に なりました。|Sports day was postponed because of rain.
至|シ|いた(る)|冬至|とうじ|🍋|冬至は 一年で 昼が いちばん 短い 日です。|6|1|reach; utmost|winter solstice|とうじ は いちねん で ひる が いちばん みじかい ひ です。|The winter solstice is the day with the shortest daylight of the year.
誕|タン|—|誕生日|たんじょうび|🎂|今日は 妹の 誕生日です。|6|1|birth|birthday|きょう は いもうと の たんじょうび です。|Today is my younger sister's birthday.
幼|ヨウ|おさな(い)|幼い|おさない|👶|幼い 弟と 遊びます。|6|2|very young|very young|おさない おとうと と あそびます。|I play with my little brother.
若|ジャク・ニャク|わか(い)・も(しくは)|若葉|わかば|🌱|春に なると 若葉が 出ます。|6|3|young|young leaves|はる に なる と わかば が でます。|Young leaves come out in spring.
我|ガ|われ・わ|我が家|わがや|🏡|我が家の 犬は 白いです。|6|1|I; self|our home|わがや の いぬ は しろい です。|Our family's dog is white.
己|コ・キ|おのれ|自己|じこ|🙋‍♂️|新しい クラスで 自己しょうかいを します。|6|1|oneself|self|あたらしい クラス で じこしょうかい を します。|I introduce myself in my new class.
創|ソウ|つく(る)|創作|そうさく|✏️|自分で 考えた 話を 創作します。|6|1|create|creative writing|じぶん で かんがえた はなし を そうさく します。|I write a story I made up myself.
奏|ソウ|かな(でる)|演奏|えんそう|🎺|音楽会で 演奏します。|6|1|play (music)|musical performance|おんがくかい で えんそう します。|I perform at the school concert.
劇|ゲキ|—|劇|げき|🎭|学芸会で 劇を します。|6|2|drama; play|play; drama|がくげいかい で げき を します。|We put on a play at the school arts festival.
映|エイ|うつ(る)・うつ(す)・は(える)|映画|えいが|🎬|家族で 映画を 見ました。|6|4|reflect; project|movie|かぞく で えいが を みました。|My family watched a movie.
展|テン|—|展覧会|てんらんかい|🖼️|図工の 作品を 展覧会に 出します。|6|1|exhibit; expand|exhibition|ずこう の さくひん を てんらんかい に だします。|I put my artwork in the exhibition.
覧|ラン|—|回覧板|かいらんばん|📋|回覧板を となりの 家に 回します。|6|1|look; view|neighborhood notice board|かいらんばん を となり の いえ に まわします。|I pass the neighborhood notice on to the house next door.
操|ソウ|みさお・あやつ(る)|体操|たいそう|🤸‍♀️|朝に ラジオ体操を します。|6|1|operate; exercise|exercises|あさ に ラジオたいそう を します。|I do radio exercises in the morning.
揮|キ|—|指揮|しき|🎼|音楽会で 指揮を します。|6|1|wave; direct|conducting (music)|おんがくかい で しき を します。|I conduct at the school concert.
拡|カク|—|拡大|かくだい|🔍|虫めがねで 拡大して 見ます。|6|1|expand|enlargement|むしめがね で かくだい して みます。|I look at it enlarged with a magnifying glass.
縮|シュク|ちぢ(む)・ちぢ(まる)・ちぢ(める)・ちぢ(れる)・ちぢ(らす)|縮む|ちぢむ|🧶|セーターを あらったら 縮みました。|6|1|shrink|to shrink|セーター を あらったら ちぢみました。|My sweater shrank when I washed it.
収|シュウ|おさ(める)・おさ(まる)|回収|かいしゅう|♻️|空きかんを 回収します。|6|3|collect; obtain|collection|あきかん を かいしゅう します。|We collect empty cans.
探|タン|さぐ(る)・さが(す)|探す|さがす|🔎|なくした かぎを 探します。|6|3|search|to look for|なくした かぎ を さがします。|I look for the key I lost.
訪|ホウ|おとず(れる)・たず(ねる)|訪ねる|たずねる|🚪|友だちの 家を 訪ねます。|6|3|visit|to visit|ともだち の いえ を たずねます。|I visit my friend's house.
推|スイ|お(す)|推理|すいり|🕵️|話を 読んで 答えを 推理します。|6|1|guess; push|reasoning; detective work|はなし を よんで こたえ を すいり します。|I read the story and figure out the answer.
捨|シャ|す(てる)|捨てる|すてる|🗑️|ごみを ごみばこに 捨てます。|6|2|throw away|to throw away|ごみ を ごみばこ に すてます。|I throw trash into the trash can.
担|タン|かつ(ぐ)・にな(う)|担任|たんにん|🧑‍🏫|担任の 先生に 話します。|6|2|carry; be in charge|homeroom teacher|たんにん の せんせい に はなします。|I talk to my homeroom teacher.
退|タイ|しりぞ(く)・しりぞ(ける)|退場|たいじょう|🚶|試合が 終わって 選手が 退場します。|6|3|retreat; leave|leaving (the field)|しあい が おわって せんしゅ が たいじょう します。|The game ends and the players leave the field.
除|ジョ・ジ|のぞ(く)|除雪|じょせつ|❄️|大雪の 日は 除雪車が 道の 雪を どかします。|6|3|remove|snow removal|おおゆき の ひ は じょせつしゃ が みち の ゆき を どかします。|On heavy snow days, snowplows clear the roads.
閉|ヘイ|と(じる)・と(ざす)・し(める)・し(まる)|閉める|しめる|🔒|ドアを 閉めます。|6|3|close|to close|ドア を しめます。|I close the door.
降|コウ|お(りる)・お(ろす)・ふ(る)|降る|ふる|🌧️|朝から 雨が 降って います。|6|3|fall; get off|to fall (rain, snow)|あさ から あめ が ふって います。|It has been raining since morning.
割|カツ|わ(る)・わり・わ(れる)・さ(く)|割る|わる|🍉|すいかを 二つに 割ります。|6|3|divide; split|to split|すいか を ふたつ に わります。|I split a watermelon in two.
就|シュウ・ジュ|つ(く)・つ(ける)|就職|しゅうしょく|💼|兄が 会社に 就職しました。|6|1|take a job; settle in|getting a job|あに が かいしゃ に しゅうしょく しました。|My older brother got a job at a company.
勤|キン・ゴン|つと(める)・つと(まる)|勤める|つとめる|🏬|父は 市役所に 勤めて います。|6|3|work; serve|to work (for)|ちち は しやくしょ に つとめて います。|My father works at city hall.
専|セン|もっぱ(ら)|専門|せんもん|🔬|兄は 大学で 理科を 専門に 学んで います。|6|2|specialty; exclusive|specialty; major|あに は だいがく で りか を せんもん に まなんで います。|My older brother studies science as his major at university.
従|ジュウ・ショウ・ジュ|したが(う)・したが(える)|従う|したがう|🚦|信号に 従って 道を わたります。|6|1|obey; follow|to obey|しんごう に したがって みち を わたります。|I follow the traffic light when I cross the road.
納|ノウ・ナッ・ナ・ナン・トウ|おさ(める)・おさ(まる)|納める|おさめる|💴|国に 税金を 納めます。|6|1|pay; store|to pay (to the state)|くに に ぜいきん を おさめます。|We pay taxes to the country.
鋼|コウ|はがね|鉄鋼|てっこう|🏗️|工場で 鉄鋼を 作ります。|6|1|steel|steel|こうじょう で てっこう を つくります。|Steel is made at the factory.
刻|コク|きざ(む)|刻む|きざむ|🥕|ねぎを 細かく 刻みます。|6|3|carve; chop; time|to chop finely|ねぎ を こまかく きざみます。|I chop the green onion finely.
模|モ・ボ|—|模型|もけい|🚂|電車の 模型を 作ります。|6|1|model; imitate|model|でんしゃ の もけい を つくります。|I make a model train.
棒|ボウ|—|鉄棒|てつぼう|🧒|休み時間に 鉄棒で 遊びます。|6|2|stick; pole|horizontal bar|やすみじかん に てつぼう で あそびます。|I play on the horizontal bar during recess.
巻|カン|ま(く)・まき|巻く|まく|🩼|けがを した 指に ほうたいを 巻きます。|6|2|roll; wind|to wrap|けが を した ゆび に ほうたい を まきます。|I wrap a bandage around my injured finger.
郷|キョウ・ゴウ|—|故郷|こきょう|🏘️|夏休みに 父の 故郷へ 行きます。|6|1|hometown|hometown|なつやすみ に ちち の こきょう へ いきます。|I go to my father's hometown during summer vacation.
域|イキ|—|地域|ちいき|🗺️|地域の 祭りに 参加します。|6|2|area; region|local area; community|ちいき の まつり に さんか します。|I take part in the local festival.
沿|エン|そ(う)|沿う|そう|🛤️|川に 沿って 歩きます。|6|1|along|to go along|かわ に そって あるきます。|I walk along the river.
諸|ショ|—|諸島|しょとう|🏝️|南の 海には 島が 集まった 諸島が あります。|6|2|various; many|group of islands|みなみ の うみ に は しま が あつまった しょとう が あります。|In the southern sea there are island groups.
臨|リン|のぞ(む)|臨海|りんかい|🌅|夏に 海の 近くで 臨海学校が あります。|6|1|face; attend|seaside (school)|なつ に うみ の ちかく で りんかいがっこう が あります。|In summer there is a seaside school camp.
座|ザ|すわ(る)|正座|せいざ|🧎|たたみの 上で 正座します。|6|3|seat; sit|sitting properly (seiza)|たたみ の うえ で せいざ します。|I sit properly on the tatami mat.
頂|チョウ|いただ(く)・いただき|頂上|ちょうじょう|⛰️|山の 頂上に 着きました。|6|3|summit; receive|summit|やま の ちょうじょう に つきました。|I reached the top of the mountain.
垂|スイ|た(れる)・た(らす)|垂直|すいちょく|📐|三角じょうぎで 垂直な 線を 引きます。|6|1|hang down|perpendicular|さんかくじょうぎ で すいちょくな せん を ひきます。|I draw a perpendicular line with a set square.
縦|ジュウ|たて|縦|たて|↕️|ノートに 縦の 線を 引きます。|6|1|vertical|vertical|ノート に たて の せん を ひきます。|I draw a vertical line in my notebook.
並|ヘイ|なみ・なら(べる)・なら(ぶ)・なら(びに)|並ぶ|ならぶ|👫|一列に 並びます。|6|2|line up; ordinary|to line up|いちれつ に ならびます。|We line up in a single line.
簡|カン|—|簡単|かんたん|👍|この 問題は 簡単です。|6|2|simple; brief|easy; simple|この もんだい は かんたん です。|This problem is easy.
難|ナン|むずか(しい)・かた(い)|難しい|むずかしい|😵|この 問題は 難しいです。|6|3|difficult|difficult|この もんだい は むずかしい です。|This problem is difficult.
誤|ゴ|あやま(る)|誤り|あやまり|❌|計算の 誤りを 直します。|6|3|mistake|mistake; error|けいさん の あやまり を なおします。|I fix my calculation mistakes.
疑|ギ|うたが(う)|疑問|ぎもん|🧐|ふしぎに 思った 疑問を 調べます。|6|3|doubt|question; doubt|ふしぎ に おもった ぎもん を しらべます。|I look into the questions I wondered about.
異|イ|こと|異なる|ことなる|🔀|二つの 絵は 色が 異なります。|6|1|different|to be different|ふたつ の え は いろ が ことなります。|The two pictures are different colors.
警|ケイ|—|警察|けいさつ|👮|警察の 人が 町を 守って います。|6|3|warn; guard|police|けいさつ の ひと が まち を まもって います。|Police officers protect the town.
厳|ゲン・ゴン|おごそ(か)・きび(しい)|厳しい|きびしい|🥶|冬の 寒さが 厳しいです。|6|1|strict; severe|severe; harsh|ふゆ の さむさ が きびしい です。|The winter cold is severe.
秘|ヒ|ひ(める)|秘密|ひみつ|🤫|二人だけの 秘密です。|6|1|secret|secret|ふたり だけ の ひみつ です。|It is a secret just between the two of us.
密|ミツ|—|密林|みつりん|🌴|密林に 動物が すんで います。|6|1|dense; secret|jungle|みつりん に どうぶつ が すんで います。|Animals live in the jungle.
処|ショ|—|処理|しょり|🧾|ごみを きちんと 処理します。|6|3|deal with; place|disposal; handling|ごみ を きちんと しょり します。|We dispose of trash properly.
貴|キ|たっと(い)・とうと(い)・たっと(ぶ)・とうと(ぶ)|貴重|きちょう|🏺|はくぶつ館で 貴重な 品物を 見ました。|6|1|precious; noble|precious; valuable|はくぶつかん で きちょうな しなもの を みました。|I saw precious objects at the museum.
純|ジュン|—|純白|じゅんぱく|⚪|純白の 雪が つもりました。|6|2|pure|pure white|じゅんぱく の ゆき が つもりました。|Pure white snow piled up.
値|チ|ね・あたい|値段|ねだん|🏷️|この 本の 値段は いくらですか。|6|3|price; value|price|この ほん の ねだん は いくら です か。|How much is this book?
著|チョ|あらわ(す)・いちじる(しい)|著者|ちょしゃ|✒️|この 本の 著者に 手紙を 書きます。|6|2|author; notable|author|この ほん の ちょしゃ に てがみ を かきます。|I write a letter to the author of this book.
遺|イ・ユイ|—|遺産|いさん|🗿|世界遺産の お寺を 見学しました。|6|1|leave behind; legacy|heritage|せかいいさん の おてら を けんがく しました。|I visited a temple that is a World Heritage Site.
班|ハン|—|班|はん|👥|班で 話し合って 決めます。|6|1|group; squad|group|はん で はなしあって きめます。|We talk it over and decide in our group.
供|キョウ・ク|そな(える)・とも|子供|こども|👧|子供たちが 公園で 遊んで います。|6|3|offer; companion|children|こどもたち が こうえん で あそんで います。|Children are playing in the park.
派|ハ|—|立派|りっぱ|🏆|立派な 作品が できました。|6|1|faction; send|splendid|りっぱな さくひん が できました。|A splendid piece of work was finished.
系|ケイ|—|太陽系|たいようけい|🪐|地球は 太陽系の なかまです。|6|1|system; lineage|solar system|ちきゅう は たいようけい の なかま です。|The Earth is part of the solar system.
策|サク|—|対策|たいさく|🛡️|かぜの 対策に 手を あらいます。|6|1|plan; measure|measures|かぜ の たいさく に て を あらいます。|I wash my hands to prevent colds.
暖|ダン|あたた(か)・あたた(かい)・あたた(まる)・あたた(める)|暖かい|あたたかい|☀️|春の 暖かい 日です。|6|1|warm|warm|はる の あたたかい ひ です。|It is a warm spring day.
紅|コウ・ク|べに・くれない|紅葉|こうよう|🍁|秋の 山は 紅葉が きれいです。|6|2|crimson|autumn leaves|あき の やま は こうよう が きれい です。|The autumn leaves in the mountains are beautiful.
盛|セイ・ジョウ|も(る)・さか(る)・さか(ん)|盛る|もる|🍚|ごはんを 茶わんに 盛ります。|6|1|heap up; prosper|to serve (food)|ごはん を ちゃわん に もります。|I serve rice into a bowl.
蔵|ゾウ|くら|冷蔵庫|れいぞうこ|🧊|ジュースを 冷蔵庫に 入れます。|6|2|storehouse|refrigerator|ジュース を れいぞうこ に いれます。|I put juice in the refrigerator.
存|ソン・ゾン|—|保存|ほぞん|🫙|食べ物を 冷蔵庫に 入れて 保存します。|6|3|exist; keep|keeping; storing|たべもの を れいぞうこ に いれて ほぞん します。|I store food in the refrigerator.
危|キ|あぶ(ない)・あや(うい)・あや(ぶむ)|危ない|あぶない|⚠️|道路で 遊ぶのは 危ないです。|6|3|dangerous|dangerous|どうろ で あそぶ の は あぶない です。|Playing on the road is dangerous.
敵|テキ|かたき|敵|てき|🔴|ドッジボールで 敵の チームに 勝ちました。|6|1|enemy|enemy; opponent|ドッジボール で てき の チーム に かちました。|We beat the other team at dodgeball.
射|シャ|い(る)|反射|はんしゃ|🪞|鏡で 日光を 反射させます。|6|1|shoot; reflect|reflection|かがみ で にっこう を はんしゃ させます。|I reflect sunlight with a mirror.
姿|シ|すがた|姿勢|しせい|🙆‍♂️|よい 姿勢で 本を 読みます。|6|1|figure; posture|posture|よい しせい で ほん を よみます。|I read a book with good posture.
欲|ヨク|ほっ(する)・ほ(しい)|欲しい|ほしい|🧸|新しい 本が 欲しいです。|6|3|desire; want|to want|あたらしい ほん が ほしい です。|I want a new book.
`,
groups: {"5": ["一二三四五", "六七八九十", "百千円日月", "火水木金土", "山川上下中", "右左大小人", "子女男休見", "出入生白天", "雨気学校先", "年本名車東", "西南北午後", "今時毎父母", "友食国語読", "書話聞行来", "万半分高長", "電何前外間"], "4": ["田目口手足", "力立早正青", "赤空夕花犬", "町音字文春", "夏秋冬方朝", "昼夜週曜風", "兄弟姉妹親", "自家体牛鳥", "魚肉茶海野", "地公京店場", "社室教図言", "答歌画紙走", "歩止帰通近", "道売買少多", "強広思考知", "理心同工台", "切色黒明新", "古元作会用", "楽計医病院", "屋飲味意代", "起始終発着", "持送運動習", "勉漢題員者", "主族仕事使", "住旅駅転安", "急注重銀品", "物研究写真", "館世界洋業", "開待去問有", "集度死服悪", "飯料試験建", "不別借以英", "特堂貸質私映"], "3": ["王耳石草雪", "晴光頭顔首", "馬米原園市", "科数声鳴絵", "点遠太形直", "合船引内番", "当才組活回", "交記身歯薬", "局庭箱葉畑", "港寒陽悲苦", "感想具昔期", "号等次横両", "向反取受指", "返追進落投", "打勝負球泳", "君他係役所", "宿客乗速全", "守助流消深", "暗神式酒都", "部商配調実", "表曲美平和", "育遊放路登", "談申相対決", "定予由列礼", "幸福命息面", "化様富静種", "冷熱愛笑好", "念夫徒老席", "辞説約単最", "差側位置働", "労官戦争敗", "努束飛便連", "達機選議民", "果産候景積", "折観察覚変", "加続伝未無", "必要共初参", "願給利昨末", "満欠残良的", "成完失然散", "害法治信関", "類例求望付", "険祖政制財", "費得易資師", "識能術職規", "許罪犯判責", "任務喜情夢", "賛性格妻婦", "居留構精増", "過迷招常因", "破殺断経演", "報告示確似", "現備適慣解", "限際支雑貧", "非絶件在状", "寄余容程背", "腹吸呼痛洗", "権亡済論否", "認宅窓段優", "困忘晩暮若", "収探訪退除", "閉降割勤刻", "座頂難誤疑", "警処値供存危欲"], "2": ["玉貝竹林森", "虫村糸雲星", "毛羽麦池谷", "岩里寺門戸", "算線弱細丸", "角黄鼻血皮", "階庫湯皿植", "根緑湖岸波", "島温氷筆板", "秒倍央拾練", "章委童鉄油", "炭軽短祭県", "区州農荷坂", "橋柱城群府", "香菜塩焼浴", "孫児課卒訓", "億兆量低底", "極辺周陸灯", "臣軍兵競勇", "衣帯輪械印", "刷漁材季照", "固録改協仲", "各祝希貨札", "令順清浅栄", "芸省副包管", "枝耕象豊河", "境液防鉱銅", "綿布歴史武", "仏像領総貯", "税額損貿輸", "営講績技刊", "版編述則禁", "快築造設型", "粉混減再復", "複移逆接採", "査測比均永", "久旧暴燃毒", "効航停導賞", "団勢可準囲", "圧厚個略胃", "脳臓骨胸乳", "補宇針砂泉", "灰卵蒸干装", "裏党庁署律", "拝宝将革券", "預郵届誌冊", "詞承机片枚", "層敬尊乱翌", "延幼劇捨担", "専棒巻域諸", "並簡純著紅蔵"], "1": ["汽刀弓矢豆", "暑笛帳昭丁", "詩級第宮羊", "整茨栃埼潟", "井岐阜梨奈", "阪滋賀岡媛", "徳佐崎熊鹿", "縄沖芽梅松", "養健康泣典", "唱街郡倉司", "隊功鏡旗器", "挙票牧節結", "案博標巣径", "氏桜幹肥飼", "眼脈酸素災", "救護織士墓", "舎統価益授", "修句条弁証", "義保志謝態", "独製往張提", "検率紀故衛", "潔興評応仮", "属基序腸肺", "筋舌視看傷", "障宙磁源潮", "穴樹株蚕絹", "穀俵糖熟染", "憲閣裁衆盟", "皇后陛幕宗", "銭賃訳俳朗", "討批宣寸尺", "恩忠孝仁誠", "善聖奮激至", "誕我己創奏", "展覧操揮拡", "縮推就従納", "鋼模郷沿臨", "垂縦異厳秘", "密貴遺班派", "系策暖盛敵射姿"]},
similar: ['人入八','木本林森休村','日目白百田','大犬天立','王玉正五','千十手','右左石名','土上出王','口日中田',
  '子字学','小水糸','一二三','見貝目耳','早草車','青生先','夕名','川小三','月円','九力','四西','文天','竹休','花草','町田','虫中','気文','年生','校村','雨空','音立','男田','赤土','女子',
  // 2年（1年の字とも まぎらわしい組）
  '午牛年','大太犬天','木米来本','日白自目百首','車東','工土王','刀力万方九','弓引','今会合','西四','毎母海',
  '体休','間門聞','時寺','晴青','星生','語話読記計言','紙糸細線組','鳥鳴馬','黄田','黒里野理','週通道遠近',
  '朝明月','少小','多夕名外','古右石岩','首道','頭顔','内肉円','分半','公台','交父文','光元先','才千','戸声',
  '店広','雲雪雨電','谷合','原京','池地','歩止正','前首','算答','社土','室家','園遠国図回','教考','行形','画田',
  // 3年（1・2年の字とも まぎらわしい組）
  '持待時特寺','暑者都','湯場陽湖','温湖','級組終練緑','係糸','横黄','反坂板返','皮波','住柱注主','使便代他',
  '島鳥','鼻自','血皿','苦草若','由田申','申神','根銀','曲農','有右','員買貝','漢美','宿宮','実宝','客各',
  '院完','局同','向同','具県','君名','起走','送追進','速運','部都','服朋','役投','消流','炭岸','庫車','庭度',
  '館食飲','乗来','酒西','死化','息自','悪亜','式代','取耳','拾合','受愛','指持','秒少','倍部','第弟','等寺',
  '題頭','章音','詩時','勉力','研形','究九','調周','表衣','写字','真直','福幸','命今','整正','列死','礼札',
  '度席','羊洋美','荷何','農曲','遊旅族方','放方','開問聞門間','登発','央英','両雨','次欠','丁町','号口','畑火田',
  '氷水永','寒実','軽転','深探','短豆','暗音','安守女',
  // 4年（1〜3年の字とも まぎらわしい組）
  '官管','械機','低底','末未本','夫失天','令冷今','票標','浅残','埼崎','梨利','札礼','輪車','栄労','億意','験駅','清晴青静','健建','借昔',
  '給組','結給','漁魚','節箱','季委','材村林','郡君群','達幸','念今','笑竹','児見','徒走','席度','典曲','訓川','兆北','約的','街行',
  '陸坂','灯町','倉食','軍車運','隊階','戦単','争事','敗貝','勇男','功力','衣表','束東','旗族','便使','連運','器品','民氏','牧物',
  '産生','景京','照昭','固古','観見','察祭','覚学見','録緑','案安','加力','続読売','伝転','不木','必心','仲中','各名','願頭',
  '貨化','昨作','順川','欠次','英央','特持','良食','完院','失矢','治台','関開','省少','例列','副福',
  // 5年（1〜4年の字とも まぎらわしい組）
  '経径軽','測側則','境鏡','績積責','張帳','輸輪','綿線','際祭','険検験','祖組','往住','授受','構講','製制','精清晴情',
  '技枝支','復複','武式','識織職','義議','個固','価仮','可何河','故古','液夜','証正','貸貨','堂常賞','準進','団因','墓基',
  '飼飯','象像','豊農','眼根','酸酒','防方','救球','鉱広','銅同','布市','史使','舎余','政正','統続','領頭','財材','税説',
  '益塩','得待','貿買','資次','営栄','版板','述術','規観','許計','判半','弁台','任仕','務努','保休','快決','志心','態能',
  '性生','格各','婦帰','居古','独虫','造告','設役','型形','粉分','減感','移多','過週','逆送','迷米','提題','招昭','採菜',
  '比北','率卒','紀記','破波皮','燃然','衛街','潔清','効交','航港','導道','勢熱','評平','現見','解角','囲井','限根','属居',
  '圧土','厚原','雑集','非悲','基期','件牛','状犬','余茶','容客','序予','略各','永水氷','旧日',
  // 6年（1〜5年の字とも まぎらわしい組）
  '暮幕墓','券巻','署暑著者','敬警','臓蔵','誤語','俵表','簡間','陛階','腸場湯','腹復複','探深','値直植','捨拾','若苦','痛通','敵適','党堂','論輪','源原','訳駅','宙由油','盟明','批比','訪防方','層増','洗先','誌詞','創倉','晩勉','預予','純練','拝持','縮宿','揮運軍','絹続','姿次','誕延','券紙','派流','乳礼','卵印','宝玉','専博','域城','銭線','憲害','蒸承','暖温','紅工','欲谷','背北','吸級','困因','忘亡','宅宇','窓空'],
people: '二人子女男右左足力立休見出入早正学先年字文名土雨'
  + '父母兄弟姉妹親友自頭顔首体言読書話聞答声歌走歩止行来帰思考知教会組作切引答当外前後今'
  + '身歯血病階飲味植暑寒悲苦感想意板帳起着持取拾受投打勝負運動練習泳勉漢詩章題委員級童君者主他族仕使係役住所旅客乗速安全守助急'
  + '重深育遊放開待去坂登問談申相対決定整列集礼幸息死服面化悪'
  + '料養健康浴冷熱愛笑泣好念夫孫児徒老課試験卒辞説訓唱約量単最側周位灯軍隊戦争競敗勇努功働労官司臣衣帯束鏡旗便連達選挙票議民節景照積折結固観察覚録案改伝不無必要共協仲各別祝初参願希札借給昨令末以順浅英特良的標成完失散芸法治関省類例副求望付'  // 4年
  + '飼脈素防険護史祖武士墓堂領総税貸額益損得易資授講師修績識技能術職版編句述規許犯判証責任務保喜情志夢謝賛態性格妻婦居留独構設質再復移逆迷接張提招採検査測比久常故因導断経演興団勢報告示確似準適慣解囲雑貧絶基件在状寄容序眼'  // 5年
  + '看傷痛呼背胸吸視補拝将訳詞俳朗論討批宣否認承私恩敬尊孝誠善優奮激困乱忘誕幼我己創奏劇揮操探訪推捨担退閉就勤専従納刻巻座並簡難誤疑警秘班供敵姿欲危',
lookalike: ['空気雨', '天月夕', '林森木', '日気夕', '小草花', '田村町', '学本字文',
  // 2年（まとめ絵の指示文_2年.md の場面から、にていそうな絵）
  '冬雪北首', '夏雲', '親鳥羽鳴', '聞耳', '家村里', '米食', '石岩', '谷山川', '原走', '里田村', '野道', '京市校門行', '来車', '通道', '遠野', '帰家', '売買店', '万円金', '分食', '半赤', '多花', '姉弟', '交番', '記夜明', '楽食公園', '回丸', '組門校', '会公園', '用先教室', '作土', '活朝', '当矢', '古本', '才五', '前門校', '間林木', '番走', '外引', '内丸円', '何工', '黄花草', '明夜室', '弓矢', '切紙工', '刀切', '汽電', '台車', '船海', '同石岩', '角米食', '合食', '直車工', '思考', '知答', '理見虫', '弱風', '広校', '場公園', '室先学教', '数玉', '話教', '語答', '画紙点線', '画絵色', '今時計', '東西朝夕', '晴日空雲午', '星光夜月', '父親母曜', '兄姉', '弟妹子', '言話答声歌', '読本語書記毎', '走歩',
  '原野草', '公園', '寺社', '教室科', '算数', '形同', '太木林', '少水', '行来帰通', '細糸', '丸円玉', '前外内間',
  // 3年（まとめ絵の指示文_3年.md の場面から、にていそうな絵）
  '医病院局薬', '局員', '屋館', '庭植畑', '箱部', '庫乗転', '湯味温', '豆面', '飲注', '葉感', '植育', '畑業農', '岸流', '洋波島', '氷飲注', '温皿', '帳勉章題', '具使筆', '笛練', '期急級', '代遊次', '等勝急', '号路', '倍皿', '両向反', '向急', '両勝', '央平', '横追', '発駅乗', '着服', '起病', '取屋館返委童', '拾落集', '進急向等', '返局員', '落実', '運級勉', '習勉談題', '級意', '第式等', '族幸安者', '所味油丁', '住柱路宿', '宿宮昔', '旅荷', '客族', '乗待', '鉄動遊', '全級運皿', '注油湯', '消息', '重荷運', '深泳', '短勉', '神礼申', '祭面', '式期', '区級者部', '部整', '州島山', '県畑', '物緑', '配級全運表意', '銀皿温', '品局', '実根', '究植育', '曲転', '真央', '世界', '和由', '荷配', '羊毛', '農秋', '遊園', '放流川', '開窓', '待駅', '去夏海', '坂路柱道', '橋流放', '路車', '登歩', '決色絵画', '予気', '由鳥羽', '有店商品', '度温暑寒', '礼花', '幸家食', '福買', '命鳥', '息風', '死花', '化悪', '化夜星', '様王', '面顔', '感風', '事消車急', '係魚', '役様王', '湖港岸波島海船', '南島', '陽晴日', '湯温', '氷雪', '皮食', '始終', '打投球受勝負',
  '題勉章漢詩表', '意答', '員店商品', '童本', '宮神酒', '式校', '都高', '世地', '界図', '平原野', '洋海',
  '農田米', '業作', '荷運', '集秋', '坂歩', '橋川', '路道', '登山', '柱電', '予天晴', '定曜週', '有店',
  '駅電汽', '乗車', '鉄転', '流川', '炭肉火', '鼻首', '発電汽', '期校', '号交', '暗夜', '軽羽', '面化',
  '去写', '美色', '研究調', '物虫', '真当矢', '央中',
  // 4年：都道府県の字は どれも 日本地図の絵
  '茨城栃群埼潟富井岐阜静梨奈阪滋賀府岡香媛徳佐崎熊鹿縄沖億',  // 億も 日本地図の絵
  // 4年（まとめ絵の指示文_4年.md の場面から、にていそうな絵）
  '芽種芸', '松然景', '飯給', '養冷', '料加給', '熱治無', '念卒', '好辞典借', '愛連散', '児課', '夫折積', '孫老', '席置', '試競争', '験覚録', '説例令', '訓席', '唱笑', '兆望満欠', '約必仲', '量加', '単径', '最競完', '低席', '底浅清', '差量', '側連', '周散然', '位最完', '置包付', '辺径', '街栄建', '郡然景', '陸億', '灯照', '倉栄', '軍芸害', '隊順側', '戦協共', '争仲', '勇各求', '功初完', '働械機', '労努', '官議旗', '司説', '臣議選', '衣積', '帯結', '束祝', '旗競最', '輪初', '便伝', '達仲笑', '印結帯', '刷験', '挙順隊', '民借', '選希', '漁底', '牧郡', '果飯給', '産巣', '材積建', '季松', '候景郡', '照満', '固果飯', '観芸芽', '察害', '覚好', '案別', '変害察', '続候', '未飛', '不改', '要各', '共隊', '各席', '別改不', '参関', '願兆照', '希標', '祝特', '末浅', '昨続候', '以単', '残飯固果', '良希', '英別', '的試', '標労', '成協', '失積', '害菜', '然清', '省泣不', '法覚', '信側', '類底', '氏験刷', '副臣位', '求唱', '付要各', '管浴',
  // 5年（まとめ絵の指示文_5年.md の場面から、にていそうな絵）
  '眼検', '防衛潔', '貯財', '税額費', '仏像', '師授導講', '史識資容', '刊状', '弁準', '快永現', '政総領', '演仮', '賞績格喜', '燃災', '測率均', '程寄', '堂囲', '粉精', '査液', '型混', '在過紀', '暴飼', '幹枝', '肥耕雑豊', '告接', '示境', '許謝情久', '築造舎旧', '提質述賛', '技経', '減余', '増個', '非禁毒可', '版編織布',
  '貿輸航', '停断', '性格態', '素情', '居婦妻', '採張', '授務質', '堂勢団', '潔効', '暴肥', '確解適', '囲貧', '寄程',
  // 6年（まとめ絵の指示文_6年.md の場面から、にていそうな絵）
  '宇宙', '磁針砂', '蚕絹', '皇后陛', '将幕亡', '泉源', '樹株', '郵届', '誌冊', '晩暮', '暖紅', '蔵存', '敬尊恩', '論討批否宣', '簡難誤疑', '劇奏揮', '展覧創', '洗干', '腸胃', '肺吸', '骨筋', '銭券賃', '憲律衆', '閣裁', '皇宝', '党権', '宇宙系', '預納勤券', '推拡', '担己恩', '班論討', '晩誕我', '困降延', '純厳除', '密樹株', '頂奮', '敬尊孝', '盛穀', '射推', '班担己', '危欲'],
};
