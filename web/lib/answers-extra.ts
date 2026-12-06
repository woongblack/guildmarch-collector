// More questions and answers (R-25), same shape and rules as lib/answers.ts
import type { Answer } from "./answers.ts";

export const extraAnswers: Answer[] = [
  {
    slug: "guild-not-found",
    updated: "2026-11-24",
    related: ["/register/", "/guilds/"],
    text: {
      ko: {
        title: "등록할 때 길드를 찾지 못했다고 나와요",
        summary: "지역이 맞는지, 이름이 게임에 표시되는 그대로인지 먼저 확인해 주세요. 공식 API가 그 지역에서 그 이름의 길드를 돌려주지 않으면 찾을 수 없다고 나옵니다. 10레벨 미만 캐릭터만 있는 길드도 API에서 보이지 않습니다.",
        sections: [
          { h: "길드 이름은 어떻게 찾나요?", p: [
            "입력한 이름을 소문자로 바꾸고, 띄어쓰기를 하이픈(-)으로 바꾼 이름과 입력한 그대로의 이름 두 가지로 Battle.net 공개 API에 길드를 찾습니다. 대소문자는 상관없습니다.",
            "길드 이름은 2~24자여야 합니다. 이보다 짧거나 길면 찾기 전에 입력값 확인 안내가 나옵니다.",
          ] },
          { h: "길드를 왜 찾지 못하나요?", p: [
            "지역을 잘못 골랐을 때입니다. 한국, 대만, 미국, 유럽은 서로 다른 API에서 찾으므로 길드가 있는 지역을 골라야 합니다.",
            "철자가 다를 때입니다. 비슷한 글자나 띄어쓰기 위치가 다르면 다른 이름으로 봅니다.",
            "길드원이 모두 10레벨 미만일 때입니다. 공식 API는 10레벨 미만 캐릭터를 돌려주지 않아 길드도 찾을 수 없습니다. 길드원 한 명이라도 10레벨을 넘긴 뒤 다시 시도해 주세요.",
          ] },
          { h: "다른 안내 문구는 무슨 뜻인가요?", p: [
            "Battle.net이 응답하지 않으면 찾지 못함이 아니라 \"지금은 등록할 수 없습니다\"가 나옵니다. 잠시 뒤 다시 시도하면 됩니다.",
            "제외 요청으로 빠진 길드는 다시 등록할 수 없다는 안내가 따로 나옵니다.",
          ] },
        ],
      },
      en: {
        title: "Registration says our guild can't be found",
        summary: "Check the region first, then that the name is exactly as it appears in game. If the official API doesn't return a guild by that name in that region, you'll see the not-found message. A guild whose members are all below level 10 isn't visible to the API either.",
        sections: [
          { h: "How is the guild name looked up?", p: [
            "We lower-case the name and look it up on the public Battle.net API twice: with spaces turned into hyphens, and as typed. Upper and lower case don't matter.",
            "Guild names must be 2 to 24 characters. Anything shorter or longer gets the check-your-entry message before any lookup.",
          ] },
          { h: "Why might the guild not be found?", p: [
            "The wrong region. Korea, Taiwan, the Americas and Europe are looked up on separate APIs, so pick the region the guild is in.",
            "A spelling difference. A similar-looking letter or a space in another place counts as a different name.",
            "All members below level 10. The official API doesn't return characters below level 10, so the guild can't be found. Try again once at least one member is past level 10.",
          ] },
          { h: "What do the other messages mean?", p: [
            "If Battle.net doesn't answer, you see \"Guilds can't be added right now\" instead. Try again in a little while.",
            "A guild removed by a removal request gets its own message saying it can't be added again.",
          ] },
        ],
      },
      "zh-tw": {
        title: "登記時顯示找不到公會",
        summary: "請先確認地區是否正確，以及名稱是否與遊戲中顯示的完全相同。官方 API 在該地區找不到這個名稱的公會時，就會顯示找不到。只有 10 級以下角色的公會，API 也查不到。",
        sections: [
          { h: "公會名稱是怎麼查找的？", p: [
            "我們會把輸入的名稱轉成小寫，並用兩種寫法到 Battle.net 公開 API 尋找公會：把空格換成連字號（-）的名稱，以及原樣輸入的名稱。大小寫沒有影響。",
            "公會名稱必須是 2～24 個字。太短或太長時，在尋找之前就會顯示請確認輸入內容。",
          ] },
          { h: "為什麼會找不到公會？", p: [
            "選錯地區。韓國、台灣、美洲、歐洲使用不同的 API，所以要選擇公會所在的地區。",
            "拼寫不同。相似的字或空格位置不同，都會被當成不同的名稱。",
            "成員全部未滿 10 級。官方 API 不會回傳 10 級以下的角色，所以也找不到公會。請在至少一位成員超過 10 級後再試一次。",
          ] },
          { h: "其他訊息是什麼意思？", p: [
            "Battle.net 沒有回應時，會顯示「目前無法登記」而不是找不到。稍後再試即可。",
            "因移除申請而退出的公會，會另外顯示無法再次登記的訊息。",
          ] },
        ],
      },
    },
  },
  {
    slug: "guild-renamed-or-disbanded",
    updated: "2026-11-24",
    related: ["/guide/", "/register/"],
    text: {
      ko: {
        title: "길드 이름이 바뀌거나 길드가 해체되면 어떻게 되나요?",
        summary: "정기 갱신 때 읽는 명단에서 길드를 찾지 못하면 \"길드를 찾을 수 없음\"으로 바뀝니다. 그 주는 주 시작 명단으로 순위를 유지하고, 다음 주부터 순위 밖이 되며 영토 지도의 땅은 모두 빈칸이 됩니다. 이름을 바꾼 길드는 새 이름으로 다시 등록하면 새 길드로 집계합니다.",
        sections: [
          { h: "언제 '찾을 수 없음'으로 바뀌나요?", p: [
            "길드는 등록할 때의 이름으로 공식 API에서 명단을 읽습니다. 이름이 바뀌었거나 해체되어 그 이름으로 명단이 나오지 않으면 다음 갱신(월·목요일 08:00)부터 \"길드를 찾을 수 없음\"으로 표시합니다.",
            "찾을 수 없는 길드도 갱신 때마다 다시 확인합니다. 일시적인 문제였다면 명단이 다시 읽히는 갱신 때 원래 상태로 돌아옵니다.",
          ] },
          { h: "순위와 영토는 어떻게 되나요?", p: [
            "점수는 주가 시작될 때의 명단으로 셉니다. 그래서 주중에 해체돼도 그 주는 순위를 유지하고, 주 시작 명단을 읽지 못한 다음 주부터 순위에 오르지 않습니다.",
            "길드를 찾을 수 없게 된 주가 마감되면 그 길드의 영토는 수도를 포함해 모두 빈칸이 됩니다.",
          ] },
          { h: "이름을 바꾼 길드는 어떻게 하나요?", p: [
            "새 이름으로 다시 등록하면 새 길드로 등록되고, 다음 주 목요일 08:00부터 집계합니다. 예전 이름의 기록과 영토는 새 길드로 옮겨지지 않습니다.",
          ] },
        ],
      },
      en: {
        title: "What happens if our guild is renamed or disbanded?",
        summary: "If the roster read at an update can't find the guild, it's marked \"Guild not found\". It keeps its rank that week, scored from the week-start roster, drops out of the ranks from the next week, and all its map land becomes empty. A renamed guild added again under its new name is scored as a new guild.",
        sections: [
          { h: "When does a guild show as not found?", p: [
            "Rosters are read from the official API by the name the guild was registered with. If the name changed or the guild disbanded so no roster comes back, it shows as \"Guild not found\" from the next update (Monday or Thursday, 08:00 Korea time).",
            "Guilds that can't be found are still checked at every update. If it was a passing problem, the guild returns to normal at the update that reads its roster again.",
          ] },
          { h: "What happens to its ranks and territory?", p: [
            "Scores come from the roster at the start of the week, so a guild that disbands mid-week keeps its rank that week. From the next week, when no week-start roster can be read, it isn't ranked.",
            "When a week closes with the guild not found, all of its land, capital included, becomes empty.",
          ] },
          { h: "What should a renamed guild do?", p: [
            "Adding the guild again under its new name registers it as a new guild, scored from the next Thursday at 08:00 Korea time. The old name's record and land don't carry over.",
          ] },
        ],
      },
      "zh-tw": {
        title: "公會改名或解散會怎麼樣？",
        summary: "定期更新讀取名單時找不到公會，就會改為「找不到公會」。當週以週初名單保留名次，下週起不再上榜，領土地圖上的土地全部變成無主之地。改名的公會用新名稱重新登記，會以新公會計分。",
        sections: [
          { h: "什麼時候會變成找不到？", p: [
            "我們用登記時的名稱從官方 API 讀取公會名單。名稱改了或公會解散，用這個名稱讀不到名單時，從下次更新（週一或週四 07:00，台灣時間）起顯示為「找不到公會」。",
            "找不到的公會每次更新仍會再確認。如果只是暫時的問題，名單重新讀到的那次更新就會恢復原狀。",
          ] },
          { h: "排名與領土會怎樣？", p: [
            "分數以一週開始時的名單計算。所以週中解散的公會當週仍保留名次，從讀不到週初名單的下一週起不再上榜。",
            "找不到公會的那一週結算時，公會的土地連同首都全部變成無主之地。",
          ] },
          { h: "改名的公會該怎麼做？", p: [
            "用新名稱重新登記，就會登記成新的公會，從下一個週四 07:00（台灣時間）開始計分。舊名稱的紀錄與領土不會轉移到新公會。",
          ] },
        ],
      },
    },
  },
  {
    slug: "weekly-reset-times",
    updated: "2026-11-24",
    related: ["/", "/guide/"],
    text: {
      ko: {
        title: "지역별 주간 초기화 시각은 언제인가요?",
        summary: "Guild March의 새 주차는 4개 지역 모두 같은 순간인 목요일 08:00(한국 시간)에 시작합니다. 대만은 목요일 07:00, 유럽(중부)은 목요일 00:00, 미국 동부는 수요일 18:00, 미국 서부는 수요일 15:00입니다. 데이터는 목요일과 월요일의 같은 시각에 갱신합니다.",
        sections: [
          { h: "지역별 초기화 시각은 몇 시인가요?", p: [
            "한국 목요일 08:00 = 대만 목요일 07:00 = 유럽(중부) 목요일 00:00 = 미국 동부 수요일 18:00 = 미국 서부 수요일 15:00. 협정 세계시로는 수요일 23:00입니다.",
            "이 시각은 Guild March가 주를 나누는 기준입니다. 게임의 주간 초기화와는 따로입니다.",
          ] },
          { h: "서머타임에는 초기화 시각이 바뀌나요?", p: [
            "기준은 한국 시간이라 바뀌지 않습니다. 미국과 유럽이 서머타임에 들어가면 그 지역 시계로는 한 시간 늦게 보입니다. 예를 들어 미국 동부는 수요일 19:00, 유럽(중부)은 목요일 01:00이 됩니다.",
          ] },
          { h: "초기화 때 무슨 일이 일어나나요?", p: [
            "그 주가 마감되어 최종 순위, 등급, 배지가 정해지고, 영토 지도에서 진군이 일어납니다. 마감된 결과는 주차별 결과 페이지에 남습니다.",
            "새 주차는 이때 길드에 있던 10레벨 이상 구성원으로 시작합니다. 새 주차의 첫 점수는 월요일 갱신부터 보이고, 그때까지는 지난주 최종 순위를 보여 줍니다.",
          ] },
        ],
      },
      en: {
        title: "When does the weekly reset happen in each region?",
        summary: "A new Guild March week starts at the same moment in all four regions: Thursday 08:00 Korea time. That's Thursday 07:00 in Taiwan, Thursday 00:00 in Central Europe, Wednesday 18:00 US Eastern and Wednesday 15:00 US Pacific. Data refreshes on Thursday and Monday at the same time.",
        sections: [
          { h: "What time is the reset in each region?", p: [
            "Thursday 08:00 Korea = Thursday 07:00 Taiwan = Thursday 00:00 Central Europe = Wednesday 18:00 US Eastern = Wednesday 15:00 US Pacific, or Wednesday 23:00 UTC.",
            "This is where Guild March splits its weeks. It's separate from the game's own weekly reset.",
          ] },
          { h: "Does daylight saving move the reset?", p: [
            "The reset is fixed to Korea time, which doesn't change. When the US and Europe move to summer time, it lands an hour later on their clocks: Wednesday 19:00 US Eastern and Thursday 01:00 in Central Europe, for example.",
          ] },
          { h: "What happens at the reset?", p: [
            "The week closes: final ranks, tiers and badges are settled and the territory map marches. Closed results stay on the past weeks page.",
            "The new week starts with the members in each guild at that moment who are level 10 or higher. Its first scores appear at Monday's update, and until then last week's final standings stay up.",
          ] },
        ],
      },
      "zh-tw": {
        title: "各地區的每週重置時間是什麼時候？",
        summary: "Guild March 的新一週在四個地區的同一時刻開始：台灣時間週四 07:00。也就是韓國週四 08:00、歐洲（中部）週四 00:00、美國東部週三 18:00、美國西部週三 15:00。資料在週四與週一的同一時間更新。",
        sections: [
          { h: "各地區的重置時間是幾點？", p: [
            "台灣週四 07:00 = 韓國週四 08:00 = 歐洲（中部）週四 00:00 = 美國東部週三 18:00 = 美國西部週三 15:00，換算成世界協調時間是週三 23:00。",
            "這是 Guild March 劃分週次的時間，與遊戲本身的每週重置無關。",
          ] },
          { h: "夏令時間會改變重置時間嗎？", p: [
            "時間以韓國時間為準，不會改變。美國與歐洲進入夏令時間後，在當地時鐘上會晚一小時，例如美國東部變成週三 19:00，歐洲（中部）變成週四 01:00。台灣沒有夏令時間，所以一直是週四 07:00。",
          ] },
          { h: "重置時會發生什麼？", p: [
            "當週結算，確定最終排名、等級與徽章，領土地圖也會進軍。結算結果會保留在歷週結果頁面。",
            "新的一週以當時在公會中、等級 10 以上的成員開始。新一週的第一個分數在週一更新後才會出現，在那之前會顯示上週的最終排名。",
          ] },
        ],
      },
    },
  },
  {
    slug: "no-achievement-cap",
    updated: "2026-11-24",
    related: ["/guide/", "/"],
    text: {
      ko: {
        title: "업적 점수에는 왜 상한이 없나요?",
        summary: "실제 데이터에서 업적 쏠림이 작았기 때문입니다. 2026년 11월 4개 지역 11개 길드를 1.8일 동안 비교했을 때 업적은 전체 점수의 44~47%였고, 캐릭터당 업적은 많아야 5개였습니다. 첫 주차 결과를 보고 상한을 다시 검토합니다.",
        sections: [
          { h: "업적은 왜 상한 없이 시작했나요?", p: [
            "2026년 11월 9일, 상한 없이 시작하기로 정했습니다. 4개 지역 11개 길드를 1.8일 간격으로 두 번 읽어 비교한 결과입니다.",
            "업적 비중은 44~47%, 캐릭터당 최대 5개였고, 상위 10% 캐릭터가 전체 업적의 29%를 가져가 몇 명에게 크게 쏠리지 않았습니다.",
          ] },
          { h: "레벨·명예 점수와 무엇이 다른가요?", p: [
            "레벨은 캐릭터당 주 20점, 명예 킬은 주 10점에서 멈춥니다. 60레벨에 가까워지면 레벨 점수는 줄어들기 때문에, 상한이 없는 업적이 만렙 이후에도 길드가 점수를 낼 수 있는 길이 됩니다.",
            "업적은 달성 시각으로 세므로 조회가 하루 늦어도 그 주에 달성한 것은 그 주에 들어갑니다.",
          ] },
          { h: "나중에 상한이 생기나요?", p: [
            "60레벨 이후에는 업적 비중이 더 커질 수 있습니다. 첫 주차(11월 26일 마감) 결과로 비중을 다시 보고, 상한이 필요하면 바꾸기 전에 규칙 안내에 먼저 알립니다.",
          ] },
        ],
      },
      en: {
        title: "Why is there no cap on achievement points?",
        summary: "Because real data showed little skew. Comparing 11 guilds across all four regions over 1.8 days in November 2026, achievements were 44–47% of all points and no character earned more than 5. The cap is reviewed again after the first week's results.",
        sections: [
          { h: "Why did achievements start without a cap?", p: [
            "On November 9, 2026, we decided to start without a cap, after reading 11 guilds in all four regions twice, 1.8 days apart.",
            "Achievements made up 44–47% of points, the most any character earned was 5, and the top 10% of characters had 29% of all achievements, so a few players didn't dominate.",
          ] },
          { h: "How is it different from levels and honor?", p: [
            "Levels stop at 20 points per character a week and honorable kills at 10. Level points dry up near level 60, so uncapped achievements keep a way to score after the level cap.",
            "Achievements count by when they were earned, so one earned this week counts this week even if it's read a day later.",
          ] },
          { h: "Will a cap be added later?", p: [
            "Achievements may weigh more after level 60. We'll check their share in week one (closing November 26), and if a cap is needed, the rules page will say so before it changes.",
          ] },
        ],
      },
      "zh-tw": {
        title: "成就分數為什麼沒有上限？",
        summary: "因為實際資料顯示集中程度不高。2026 年 11 月比較四個地區 11 個公會 1.8 天的資料，成就佔全部分數的 44～47%，每個角色最多只完成 5 個成就。第一週結果出來後會再檢討上限。",
        sections: [
          { h: "成就為什麼一開始不設上限？", p: [
            "2026 年 11 月 9 日決定不設上限開始。這是讀取四個地區 11 個公會兩次、間隔 1.8 天比較後的結果。",
            "成就佔分數的 44～47%，單一角色最多 5 個，前 10% 的角色佔全部成就的 29%，沒有集中在少數人身上。",
          ] },
          { h: "和等級、榮譽分數有什麼不同？", p: [
            "等級每個角色每週最多 20 分，榮譽擊殺最多 10 分。接近 60 級時等級分數會減少，所以沒有上限的成就，是公會在滿級後仍能得分的方式。",
            "成就以達成時間計算，即使晚一天讀取，本週達成的成就也會算在本週。",
          ] },
          { h: "之後會加上限嗎？", p: [
            "60 級之後成就的比重可能會更大。我們會用第一週（11 月 26 日結算）的結果再看比重，如果需要上限，會先在規則說明公告再改。",
          ] },
        ],
      },
    },
  },
  {
    slug: "become-region-lord",
    updated: "2026-11-24",
    related: ["/map/", "/ranks/"],
    text: {
      ko: {
        title: "지역 영주가 되려면 어떻게 해야 하나요?",
        summary: "주가 마감될 때 지도의 한 지역에서 칸의 절반을 넘게 가지고 있으면 그 지역의 영주가 됩니다. 땅은 순위에 올라 받은 등급만큼 진군해서 늘리므로, 매주 순위에 들고 등급을 높이는 것이 영주가 되는 길입니다.",
        sections: [
          { h: "영주가 되려면 무엇이 필요한가요?", p: [
            "지도는 지역과 룰셋마다 한 장이고, 지형을 따라 나눈 지역 37곳이 있습니다. 지역마다 22~111칸입니다.",
            "주가 마감될 때 한 지역 칸의 절반을 넘게 가진 길드가 그 지역의 영주입니다. 절반을 넘는 길드가 없으면 영주도 없습니다. 영주는 매주 마감 때 다시 정해집니다.",
          ] },
          { h: "땅은 어떻게 늘리나요?", p: [
            "순위에 올라야 진군합니다. 활동 인원 5명 이상으로 순위에 들면 그 주 등급에 따라 진군 횟수를 받습니다(패왕 4, 성주와 깃발대장 3, 돌파자와 선봉 II 2, 그 밖의 등급 1, 여기에 지도 배수를 곱함).",
            "진군은 맞닿은 빈칸부터 차지하고, 수도에서 가까운 칸부터 골라 땅이 한 덩어리로 자랍니다. 빈칸이 없으면 맞닿은 칸 중 그 주 등급이 자기보다 낮은 길드의 땅을 빼앗습니다.",
          ] },
          { h: "영주 자리는 어떻게 지키나요?", p: [
            "더 높은 등급의 길드가 이웃하면 땅을 빼앗길 수 있습니다. 한 주에 잃는 땅은 진군 전에 가진 땅의 절반까지입니다.",
            "그 주 순위에 들지 못하면 진군하지 않고, 등급 0으로 취급되어 누구에게나 땅을 빼앗길 수 있습니다(수도 제외).",
            "영주 칭호는 명예입니다. 점수, 진군 횟수, 리그에는 영향이 없습니다.",
          ] },
        ],
      },
      en: {
        title: "How does a guild become a region lord?",
        summary: "A guild holding more than half the cells of a map region when a week closes becomes that region's lord. Land grows by marching, and marches come from the tier a guild earns by being ranked, so staying ranked and climbing tiers is how you get there.",
        sections: [
          { h: "What does it take to become a lord?", p: [
            "There's one map per region and ruleset, split along the terrain into 37 regions of 22 to 111 cells each.",
            "When a week closes, the guild holding more than half a region's cells is its lord. If nobody holds more than half, the region has no lord. Lords are settled again at every close.",
          ] },
          { h: "How does a guild grow its land?", p: [
            "Only ranked guilds march. With 5 or more active members a guild is ranked and gets marches by that week's tier (4 for Overlord, 3 for Castellan and Banner Captain, 2 for Breaker and Vanguard II, 1 for the rest, times the map's multiplier).",
            "Marches take neighbouring empty cells first, nearest the capital first, so land grows in one piece. With no empty cell next door, they take neighbouring cells from guilds with a lower tier that week.",
          ] },
          { h: "How does a lord keep its region?", p: [
            "A higher-tier neighbour can take your land, but no guild loses more than half of what it held before the march in one week.",
            "A guild that isn't ranked that week doesn't march and counts as tier 0, so anyone can take its land except the capital.",
            "Lord titles are honor only. They don't change scores, marches or leagues.",
          ] },
        ],
      },
      "zh-tw": {
        title: "要怎麼成為地區領主？",
        summary: "每週結算時，在地圖的某個地區擁有超過一半格數的公會，就會成為該地區的領主。土地靠上榜獲得的等級進軍來擴張，所以每週上榜、提高等級就是成為領主的方法。",
        sections: [
          { h: "成為領主需要什麼？", p: [
            "每個地區依規則各有一張地圖，依地形分成 37 個地區，每個地區 22～111 格。",
            "每週結算時，擁有某地區超過一半格數的公會就是該地區的領主。沒有公會超過一半時，該地區就沒有領主。領主在每次結算時重新決定。",
          ] },
          { h: "怎麼擴張土地？", p: [
            "只有上榜的公會才會進軍。活躍人數 5 人以上上榜後，依當週等級獲得進軍次數（霸王 4 次，城主與旗隊長 3 次，破陣者與先鋒 II 2 次，其他等級 1 次，再乘上地圖倍數）。",
            "進軍先佔領相鄰的無主之地，並從離首都近的格子開始，讓土地連成一片。沒有相鄰的空地時，會奪取相鄰且當週等級比自己低的公會的土地。",
          ] },
          { h: "怎麼守住領主？", p: [
            "等級更高的公會在旁邊時，土地可能被奪走，但一週失去的土地最多是進軍前所擁有的一半。",
            "當週沒有上榜就不會進軍，並被視為等級 0，任何公會都能奪走土地（首都除外）。",
            "領主稱號只是榮譽，不影響分數、進軍次數或分組。",
          ] },
        ],
      },
    },
  },
  {
    slug: "below-level-10",
    updated: "2026-11-24",
    related: ["/guide/", "/register/"],
    text: {
      ko: {
        title: "10레벨 미만 캐릭터는 왜 세지 않나요?",
        summary: "공식 Battle.net API가 10레벨 미만 캐릭터의 정보를 돌려주지 않기 때문입니다. 읽을 수 없는 캐릭터는 점수를 계산할 수 없어, 주가 시작될 때 10레벨 이상인 구성원만 점수와 활동 인원에 넣습니다.",
        sections: [
          { h: "API가 왜 읽지 못하나요?", p: [
            "길드 명단에는 저레벨 캐릭터도 나오지만, 캐릭터 프로필, 업적, PvP 요약은 10레벨 이상만 조회됩니다. 그래서 그 캐릭터가 얼마나 성장했는지 알 수 없습니다.",
          ] },
          { h: "10레벨 미만은 어떻게 세나요?", p: [
            "주가 시작될 때 10레벨 이상이었던 구성원만 점수에 들어가고, 그중 그 주에 접속한 구성원이 활동 인원이 됩니다.",
            "주중에 10레벨을 넘긴 캐릭터는 그 주에는 세지 않고, 다음 주 시작 때 길드에 있으면 그 주부터 셉니다.",
          ] },
          { h: "길드 페이지에는 어떻게 표시되나요?", p: [
            "10레벨 미만이거나 조회되지 않아 빠진 구성원 수는 길드 페이지에 따로 적습니다. 명단 인원과 활동 인원이 다른 이유를 그 숫자로 확인할 수 있습니다.",
          ] },
        ],
      },
      en: {
        title: "Why don't characters below level 10 count?",
        summary: "Because the official Battle.net API doesn't return characters below level 10. A character we can't read can't be scored, so only members who are level 10 or higher when the week starts count toward points and active members.",
        sections: [
          { h: "Why can't the API read them?", p: [
            "Low-level characters appear on the guild roster, but profiles, achievements and PvP summaries are only returned from level 10 up, so there's no way to see how such a character progressed.",
          ] },
          { h: "How are members below level 10 counted?", p: [
            "Only members at level 10 or higher when the week starts are scored, and of those, the ones who log in that week are active members.",
            "A character who passes level 10 mid-week doesn't count that week. If they're in the guild when the next week starts, they count from then.",
          ] },
          { h: "Where does the guild page show them?", p: [
            "The guild page shows how many members were left out for being below level 10 or not readable, which explains the gap between roster size and active members.",
          ] },
        ],
      },
      "zh-tw": {
        title: "為什麼不計算 10 級以下的角色？",
        summary: "因為官方 Battle.net API 不會回傳 10 級以下角色的資料。讀不到的角色無法計分，所以只有一週開始時等級 10 以上的成員才會計入分數與活躍人數。",
        sections: [
          { h: "API 為什麼讀不到？", p: [
            "公會名單上會出現低等級角色，但角色資料、成就與 PvP 摘要只有 10 級以上才查得到，所以無法知道這些角色成長了多少。",
          ] },
          { h: "10 級以下的成員怎麼計算？", p: [
            "只有一週開始時等級 10 以上的成員會計分，其中在這一週上線的成員就是活躍成員。",
            "週中超過 10 級的角色當週不計算；如果下週開始時還在公會中，就從下週開始計算。",
          ] },
          { h: "公會頁面上怎麼顯示？", p: [
            "公會頁面會另外寫出因未滿 10 級或無法查詢而不列入計算的成員人數，可以用這個數字了解名單人數與活躍人數的差別。",
          ] },
        ],
      },
    },
  },
  {
    slug: "logged-in-not-updated",
    updated: "2026-11-24",
    related: ["/guide/", "/"],
    text: {
      ko: {
        title: "접속 중인 캐릭터의 점수가 반영되지 않아요",
        summary: "게임에 접속 중인 캐릭터는 공식 API에서 조회되지 않습니다. 갱신(월·목요일 08:00) 때 접속 중이었다면 그 갱신에는 직전에 읽은 값을 쓰고, 로그아웃한 뒤 다음 갱신에 반영됩니다. 업적은 달성 시각으로 세므로 잃지 않습니다.",
        sections: [
          { h: "왜 늦게 반영되나요?", p: [
            "Guild March는 월요일과 목요일 08:00(한국 시간)에 Battle.net 공개 API로 캐릭터 정보를 읽습니다. 이때 게임에 접속 중인 캐릭터는 API가 정보를 돌려주지 않습니다.",
            "읽지 못한 캐릭터는 마지막으로 읽은 값으로 계산합니다. 로그아웃한 상태로 다음 08:00을 맞으면 그때 올린 레벨과 명예 킬이 반영됩니다.",
          ] },
          { h: "잃는 점수가 있나요?", p: [
            "업적은 달성한 시각으로 세므로, 늦게 읽혀도 그 주에 달성한 업적은 그 주 점수에 들어갑니다.",
            "레벨과 명예 킬은 주 시작 값과 마지막으로 읽은 값의 차이로 셉니다. 주가 마감되는 목요일 08:00에도 접속 중이었다면, 마감 뒤에 늘어난 몫은 다음 주 점수로 넘어갈 수 있습니다.",
          ] },
          { h: "확실히 반영되게 하려면 어떻게 하나요?", p: [
            "목요일 08:00 전에는 한 번 로그아웃해 두면 그 주 마지막 값이 정확히 읽힙니다. 순위표의 갱신 시각으로 언제 읽었는지 확인할 수 있습니다.",
          ] },
        ],
      },
      en: {
        title: "Our logged-in character's progress isn't showing",
        summary: "The official API doesn't return characters who are logged in. If a character is online at an update (Monday or Thursday, 08:00), the last value read stands in for that update, and its progress shows at the next update after logging out. Achievements count by when they were earned, so none are lost.",
        sections: [
          { h: "Why does it show up late?", p: [
            "Guild March reads characters from the public Battle.net API on Monday and Thursday at 08:00 Korea time. Characters logged in at that moment aren't returned.",
            "A character that can't be read is scored from the last value we read. Once it's logged out at the next 08:00 read, its new levels and honorable kills show up.",
          ] },
          { h: "Can points be lost?", p: [
            "Achievements count by when they were earned, so one earned this week counts this week even if it's read a day late.",
            "Levels and honorable kills count as the difference between the week-start value and the last value read. If a character is still logged in at the Thursday 08:00 close, gains not yet read can fall into the next week instead.",
          ] },
          { h: "How can I make sure it counts?", p: [
            "Log out once before Thursday 08:00 Korea time so the week's last values are read. The rank table shows when the data was last updated.",
          ] },
        ],
      },
      "zh-tw": {
        title: "正在遊戲中的角色分數沒有反映",
        summary: "官方 API 查不到正在遊戲中的角色。如果週一或週四 07:00（台灣時間）更新時角色在線上，那次更新會使用上一次讀到的數值，登出後的下次更新才會反映。成就以達成時間計算，所以不會遺漏。",
        sections: [
          { h: "為什麼會晚一點反映？", p: [
            "Guild March 在週一與週四 07:00（台灣時間）用 Battle.net 公開 API 讀取角色資料。這時正在遊戲中的角色，API 不會回傳資料。",
            "讀不到的角色會用上一次讀到的數值計算。在登出狀態下迎接下一個 07:00，提升的等級與榮譽擊殺就會反映。",
          ] },
          { h: "會不會少算分數？", p: [
            "成就以達成時間計算，即使晚一天讀到，本週達成的成就也會算進本週分數。",
            "等級與榮譽擊殺以週初數值和最後讀到的數值之差計算。如果週四 07:00 結算時角色仍在線上，結算後才讀到的增加量可能會算進下一週。",
          ] },
          { h: "怎麼確定會被計算？", p: [
            "在週四 07:00（台灣時間）前先登出一次，當週最後的數值就會被正確讀取。可以在排名表的更新時間確認何時讀取。",
          ] },
        ],
      },
    },
  },
  {
    slug: "mid-week-recruits",
    updated: "2026-11-24",
    related: ["/guide/", "/guilds/"],
    text: {
      ko: {
        title: "주중에 들어온 길드원은 언제부터 세나요?",
        summary: "다음 주부터 셉니다. 점수는 주가 시작되는 목요일 08:00(한국 시간)에 길드 명단에 있던 10레벨 이상 구성원으로만 계산하고, 주중에 들어온 길드원은 다음 목요일에 명단에 있으면 그 주부터 들어갑니다.",
        sections: [
          { h: "그 주에는 어느 명단을 세나요?", p: [
            "매주 목요일 08:00에 읽은 명단이 그 주의 구성원입니다. 주중에 명단이 바뀌어도 그 주 점수를 낼 구성원은 바뀌지 않습니다.",
            "주가 끝나기 직전에 고레벨 캐릭터를 데려와 점수를 올리는 일을 막으려는 규칙입니다.",
          ] },
          { h: "주중에 나간 길드원은 어떻게 되나요?", p: [
            "주 시작 때 있던 구성원은 주중에 길드를 나가도 그 주가 끝날 때까지 원래 길드 점수로 셉니다. 옮겨 간 길드에서는 다음 주부터 셉니다.",
          ] },
          { h: "새로 등록한 길드는 언제부터 세나요?", p: [
            "길드 자체도 같습니다. 등록한 다음 목요일 08:00에 주 시작 명단을 정하고 그 주부터 집계합니다.",
          ] },
        ],
      },
      en: {
        title: "When do mid-week recruits start counting?",
        summary: "From the next week. Points come only from members who were on the roster and level 10 or higher at the Thursday 08:00 Korea time start. A recruit who joins mid-week counts from the next week if they're on the roster that Thursday.",
        sections: [
          { h: "Which roster counts for the week?", p: [
            "The roster read on Thursday at 08:00 Korea time is the week's membership. Roster changes during the week don't change who scores that week.",
            "The rule stops guilds from bringing in high-level characters near the end of a week to lift their score.",
          ] },
          { h: "What about members who leave mid-week?", p: [
            "A member on the week-start roster still counts for their old guild until the week ends, even after leaving. Their new guild counts them from the next week.",
          ] },
          { h: "When do newly added guilds start counting?", p: [
            "The same goes for guilds. The roster is set on the Thursday at 08:00 after registration, and scoring starts that week.",
          ] },
        ],
      },
      "zh-tw": {
        title: "週中加入的成員從什麼時候開始計算？",
        summary: "從下週開始。分數只計算一週開始的週四 07:00（台灣時間）時就在公會名單中、且等級 10 以上的成員。週中加入的成員，如果下個週四在名單上，就從那一週開始計算。",
        sections: [
          { h: "那一週算的是哪份名單？", p: [
            "每週四 07:00（台灣時間）讀到的名單就是當週的成員。週中名單有變動，當週計分的成員也不會改變。",
            "這條規則是為了防止在一週快結束時拉進高等級角色來衝分數。",
          ] },
          { h: "週中退出的成員會怎樣？", p: [
            "週初在名單上的成員，即使週中退出公會，到該週結束為止都計入原本公會的分數。新公會從下週開始計算。",
          ] },
          { h: "新登記的公會什麼時候開始計算？", p: [
            "公會本身也一樣。登記後的下一個週四 07:00 確定週初名單，從那一週開始計分。",
          ] },
        ],
      },
    },
  },
  {
    slug: "league-change",
    updated: "2026-11-24",
    related: ["/guide/", "/ranks/"],
    text: {
      ko: {
        title: "활동 인원이 바뀌어 리그가 바뀌면 순위는 어떻게 되나요?",
        summary: "리그는 매주 그 주의 활동 인원으로 다시 정해집니다. 리그를 옮긴 주에는 새 리그 안에서 순위를 매기고, 순위표에는 오르내림 대신 \"옮겨 옴\"으로 표시하며, 그 주 급상승 배지 대상에서 빠집니다.",
        sections: [
          { h: "리그는 어떻게 정하나요?", p: [
            "활동 인원 5~19명은 소 리그, 20~49명은 중 리그, 50명 이상은 대 리그입니다. 활동 인원은 주 시작 명단의 10레벨 이상 구성원 중 그 주에 접속한 사람 수입니다.",
            "갱신 때마다 그 주 활동 인원으로 다시 계산하므로, 주중에도 리그가 바뀔 수 있습니다. 5명 아래로 떨어지면 그 주는 \"활동 인원 부족\"으로 순위 밖입니다.",
          ] },
          { h: "리그를 옮긴 주에는 어떻게 표시되나요?", p: [
            "지난주와 다른 리그에 있으면 순위 변동 숫자 대신 \"옮겨 옴\"으로 표시합니다. 서로 다른 리그의 순위를 비교하는 것은 뜻이 없기 때문입니다.",
            "급상승 배지는 같은 리그에서 2계단 이상 오른 길드에게만 주므로, 옮긴 주에는 받을 수 없습니다.",
          ] },
          { h: "등급과 영토는 어떻게 되나요?", p: [
            "등급은 마감 때 새 리그 안의 위치로 정합니다. 영토 지도는 리그와 상관없이 지역·룰셋마다 한 장이라, 리그를 옮겨도 같은 지도에서 땅을 유지합니다.",
          ] },
        ],
      },
      en: {
        title: "What happens to our rank if a change in active members moves us to another league?",
        metaTitle: "What happens to our rank if we move league?",
        summary: "Leagues are set each week from that week's active members. In a week a guild changes league, it's ranked within the new league, the table shows it as moved instead of up or down, and it can't earn the Biggest climb badge that week.",
        sections: [
          { h: "How is the league set?", p: [
            "5 to 19 active members is the small league, 20 to 49 medium, and 50 or more large. Active members are the week-start roster members at level 10 or higher who log in that week.",
            "It's worked out again at every update, so a guild can change league mid-week. Below 5, the guild is \"Not enough active members\" and unranked that week.",
          ] },
          { h: "How is a move shown?", p: [
            "A guild in a different league from last week shows as moved rather than a number of places up or down, since ranks in different leagues can't be compared.",
            "The Biggest climb badge only goes to a guild that rose at least 2 places in the same league, so it can't be earned in a week of moving.",
          ] },
          { h: "What happens to tiers and territory?", p: [
            "The tier comes from the guild's place in its new league when the week closes. The territory map is one per region and ruleset whatever the league, so the guild keeps its land on the same map.",
          ] },
        ],
      },
      "zh-tw": {
        title: "活躍人數改變導致換組時，排名會怎麼樣？",
        summary: "分組每週依當週活躍人數重新決定。換組的那一週會在新分組內排名，排名表上顯示「移入」而不是名次升降，當週也不列入最大躍升徽章。",
        sections: [
          { h: "分組怎麼決定？", p: [
            "活躍 5～19 人是小型組，20～49 人是中型組，50 人以上是大型組。活躍人數是週初名單中等級 10 以上、且當週有上線的成員人數。",
            "每次更新都會用當週活躍人數重新計算，所以週中也可能換組。少於 5 人時，當週會顯示「活躍人數不足」且不會上榜。",
          ] },
          { h: "換組那週怎麼顯示？", p: [
            "與上週分組不同時，會顯示「移入」而不是名次變化的數字，因為不同分組的名次無法比較。",
            "最大躍升徽章只頒給在同一分組上升 2 名以上的公會，所以換組那週無法獲得。",
          ] },
          { h: "等級與領土會怎樣？", p: [
            "等級依結算時在新分組內的位置決定。領土地圖不分組，每個地區與規則各一張，所以換組後土地仍保留在同一張地圖上。",
          ] },
        ],
      },
    },
  },
  {
    slug: "remove-my-character",
    updated: "2026-11-24",
    related: ["/opt-out/", "/guide/"],
    text: {
      ko: {
        title: "내 캐릭터를 순위에서 빼려면 어떻게 하나요?",
        summary: "제외 요청 페이지에서 \"캐릭터 하나 빼기\"를 고르고 지역과 캐릭터 이름을 남기면 됩니다. 다음 갱신(월·목요일 08:00)부터 순위와 길드 페이지에서 빠지고, 저장된 그 캐릭터의 정보는 모두 지웁니다. 로그인이나 연락처는 필요 없습니다.",
        sections: [
          { h: "어떻게 요청하나요?", p: [
            "제외 요청 페이지에서 요청 종류로 \"캐릭터 하나 빼기\"를 고르고, 지역과 캐릭터 이름을 적어 보내면 됩니다. 이름만 받고 이메일 같은 연락처는 받지 않습니다.",
            "캐릭터 요청은 본인 정보에 관한 요청이라 운영자 확인 없이 다음 갱신 때 자동으로 처리합니다.",
          ] },
          { h: "처리되면 어떻게 되나요?", p: [
            "그 캐릭터와 함께 저장된 레벨 기록, 업적, 구성원별 점수가 지워지고, 이후 길드 명단에 나와도 다시 저장하지 않습니다. 아직 저장된 적 없는 캐릭터도 앞으로 저장하지 않습니다.",
            "이미 마감된 주의 길드 합계는 바꾸지 않습니다. 진행 중인 주는 그 캐릭터를 빼고 다시 계산합니다.",
          ] },
          { h: "길드 전체를 뺄 수도 있나요?", p: [
            "길드 전체 제외는 로그인이 없어 누구나 요청할 수 있으므로, 남의 길드를 지우지 못하게 운영자가 확인한 뒤 처리합니다.",
          ] },
        ],
      },
      en: {
        title: "How do I remove my character from the ranks?",
        summary: "On the removal request page, choose \"Remove one character\" and leave the region and character name. It drops off the ranks and guild pages at the next update (Monday or Thursday, 08:00 Korea time), and everything stored about it is deleted. No login or contact details are needed.",
        sections: [
          { h: "How do I ask?", p: [
            "On the removal request page, choose \"Remove one character\" as the request and send the region and character name. We take the name only, never an email or other contact.",
            "A character request is about a person's own data, so it's handled automatically at the next update without waiting for a check.",
          ] },
          { h: "What happens once it's handled?", p: [
            "The character's stored levels, achievements and per-member points are deleted, and it isn't stored again even when it shows up on a guild roster. A character never stored before won't be stored from then on either.",
            "Guild totals for weeks that already closed stay as they were. The week in progress is worked out again without the character.",
          ] },
          { h: "Can a whole guild be removed?", p: [
            "Anyone can ask to remove a whole guild, since there are no logins, so the site owner checks those requests first and nobody can remove a rival's guild.",
          ] },
        ],
      },
      "zh-tw": {
        title: "要怎麼把我的角色從排名移除？",
        summary: "在移除申請頁面選擇「移除一個角色」，留下地區與角色名稱即可。從下次更新（週一或週四 07:00，台灣時間）起會從排名與公會頁面移除，並刪除已儲存的該角色所有資料。不需要登入，也不需要聯絡方式。",
        sections: [
          { h: "要怎麼申請？", p: [
            "在移除申請頁面的申請類型選擇「移除一個角色」，填寫地區與角色名稱後送出即可。只收名稱，不收電子郵件等聯絡方式。",
            "角色申請涉及本人的資料，所以不需要營運者確認，會在下次更新時自動處理。",
          ] },
          { h: "處理之後會怎樣？", p: [
            "會刪除該角色已儲存的等級紀錄、成就與成員分數，之後即使出現在公會名單上也不會再儲存。從未儲存過的角色，之後也不會儲存。",
            "已結算週次的公會合計不會更改。進行中的一週會排除該角色重新計算。",
          ] },
          { h: "可以移除整個公會嗎？", p: [
            "因為不需要登入，任何人都能申請移除整個公會，為了防止別人刪除其他公會，會由營運者確認後處理。",
          ] },
        ],
      },
    },
  },
  {
    slug: "faction-stats-meaning",
    updated: "2026-11-24",
    related: ["/factions/", "/ranks/"],
    text: {
      ko: {
        title: "진영 통계는 서버 인구를 뜻하나요?",
        summary: "아니요. 진영 통계는 Guild March에 등록한 길드만 모아 호드와 얼라이언스를 비교한 값입니다. 등록하지 않은 길드와 길드가 없는 캐릭터는 들어가지 않으므로 서버 전체 인구와는 다릅니다.",
        sections: [
          { h: "진영 통계는 무엇을 세나요?", p: [
            "지역과 룰셋마다 등록 길드를 진영별로 나눠 순위 길드 수, 활동 인원, 올린 레벨, 인원당 점수를 비교합니다. 마감된 주에는 영토 지도에서 각 진영 길드가 가진 땅도 보여 줍니다.",
            "\"우세\"는 인원당 점수가 더 높은 진영입니다. 같으면 동률입니다.",
          ] },
          { h: "왜 서버 인구가 아닌가요?", p: [
            "Guild March는 등록한 길드의 명단만 읽습니다. 어느 진영 길드가 더 많이 등록했는지에 따라 숫자가 크게 달라집니다.",
            "길드의 진영은 공식 API가 알려 주는 진영을 우선합니다. API가 진영을 주지 않으면 등록할 때 고른 진영을 씁니다.",
          ] },
          { h: "어떻게 읽으면 좋나요?", p: [
            "\"등록한 길드끼리 이번 주 어느 진영이 더 활발했나\"로 읽어 주세요. 인원당 점수는 길드 수에 덜 흔들리므로 진영 간 비교에 더 알맞습니다.",
          ] },
        ],
      },
      en: {
        title: "Do the faction stats show server population?",
        summary: "No. The faction stats compare Horde and Alliance among guilds registered with Guild March only. Unregistered guilds and characters without a guild aren't in them, so they aren't a server population.",
        sections: [
          { h: "What do the faction stats count?", p: [
            "For each region and ruleset, registered guilds are split by faction to compare ranked guilds, active members, levels gained and points per member. For closed weeks, the land each faction's guilds held on the territory map is shown too.",
            "\"Ahead\" means the faction with more points per member. Equal means even.",
          ] },
          { h: "Why isn't it the server population?", p: [
            "Guild March only reads the rosters of registered guilds, so the numbers depend heavily on which faction's guilds have registered.",
            "A guild's faction is the one the official API reports. When the API gives none, the faction chosen at registration is used.",
          ] },
          { h: "How should I read it?", p: [
            "Read it as \"which faction's registered guilds were busier this week\". Points per member move less with the number of guilds, so they're the fairer comparison.",
          ] },
        ],
      },
      "zh-tw": {
        title: "陣營統計代表伺服器人口嗎？",
        summary: "不是。陣營統計只彙整在 Guild March 登記的公會，比較部落與聯盟。沒有登記的公會和沒有公會的角色都不包含在內，所以與伺服器整體人口不同。",
        sections: [
          { h: "陣營統計計算哪些？", p: [
            "依地區與規則，把登記的公會按陣營分開，比較上榜公會數、活躍人數、提升等級與每人分數。已結算的週次還會顯示各陣營公會在領土地圖上擁有的土地。",
            "「領先」是每人分數較高的陣營，相同則為平手。",
          ] },
          { h: "為什麼不是伺服器人口？", p: [
            "Guild March 只讀取已登記公會的名單，所以數字會因哪個陣營的公會登記得多而有很大差異。",
            "公會的陣營以官方 API 回報的陣營為準。API 沒有提供陣營時，使用登記時選擇的陣營。",
          ] },
          { h: "該怎麼看？", p: [
            "請把它看成「已登記的公會中，本週哪個陣營比較活躍」。每人分數較不受公會數量影響，更適合用來比較陣營。",
          ] },
        ],
      },
    },
  },
  {
    slug: "dungeons-and-raids",
    updated: "2026-12-06",
    related: ["/guide/", "/"],
    text: {
      ko: {
        title: "던전과 레이드는 점수에 들어가나요?",
        summary: "12월 10일 4주차부터 들어갑니다. 주 시작 때 60레벨인 캐릭터가 60레벨 던전의 마지막 보스를 잡으면 1회에 2점(캐릭터당 주 10점까지), 레이드 보스를 잡으면 1마리에 1점입니다. 던전이나 레이드에서 얻은 업적은 지금처럼 업적 점수로 셉니다.",
        sections: [
          { h: "무엇을 세나요?", p: [
            "60레벨 던전의 마지막 보스 처치 1회에 2점, 캐릭터당 주 10점까지입니다. 낮은 던전은 60레벨이 혼자 몇 분 만에 돌 수 있어서 세지 않습니다.",
            "세는 던전은 7곳입니다. 검은바위 나락, 검은바위 첨탑 하층, 검은바위 첨탑 상층, 혈투의 전장, 스칼로맨스, 스트라솔름, 그리고 포에버의 새 던전 Shaper's Terrace입니다. 혈투의 전장과 스트라솔름은 통계에 보스가 하나씩만 있어서 그 보스(고르독 왕, 리븐데어 남작)를 잡아야 셉니다.",
            "레이드 보스 처치 1마리에 1점입니다. 레이드는 매주 귀속이 초기화되므로 같은 보스는 주에 한 번까지 셉니다.",
            "주 시작 때 이미 60레벨인 캐릭터만 셉니다. 60레벨까지 가는 동안 도는 던전은 레벨 점수로 이미 들어갑니다.",
          ] },
          { h: "처치 수는 어디서 읽나요?", p: [
            "블리자드 공개 API의 캐릭터 통계 중 \"던전 및 공격대\"에 보스별 누적 처치 수가 있습니다. 주 시작 때와 지금의 차이를 셉니다. 명예 킬과 같은 방식입니다.",
            "통계는 월요일과 목요일 갱신 때 읽습니다. 갱신 시각에 접속해 있으면 접속을 끝낸 뒤 다음 갱신에 반영됩니다.",
          ] },
          { h: "다른 점수는 그대로인가요?", p: [
            "그대로입니다. 레벨 1에 1점(캐릭터당 주 20점까지), 60레벨 달성 10점, 업적 하나에 5점(상한 없음), 명예 킬 10회에 1점(캐릭터당 주 10점까지)입니다.",
          ] },
        ],
      },
      en: {
        title: "Do dungeons and raids count toward the score?",
        summary: "Yes, from week 4, starting December 10. For characters already level 60 when the week starts, each last-boss kill in a level-60 dungeon is worth 2 points (up to 10 per character a week) and each raid boss kill is worth 1. Achievements earned in dungeons and raids still count as achievements.",
        sections: [
          { h: "What counts?", p: [
            "2 points per last-boss kill in a level-60 dungeon, up to 10 per character a week. Lower dungeons don't count, since a level-60 character can clear them alone in minutes.",
            "Seven dungeons count: Blackrock Depths, Lower Blackrock Spire, Upper Blackrock Spire, Dire Maul, Scholomance, Stratholme and Forever's new Shaper's Terrace. Dire Maul and Stratholme have only one boss in the statistics, so the kill counts only for that boss (King Gordok, Baron Rivendare).",
            "1 point per raid boss kill. Raid lockouts reset every week, so each boss counts once a week.",
            "Only characters already level 60 when the week starts count. Dungeons run on the way to 60 already score as levels.",
          ] },
          { h: "Where do the kill counts come from?", p: [
            "The character statistics in Blizzard's public API list lifetime kills for each boss under \"Dungeons & Raids\". The score is the difference between the start of the week and now, the same way honorable kills work.",
            "Statistics are read in the Monday and Thursday updates. A character logged in at update time shows up after logging out, at the next update.",
          ] },
          { h: "Do the other points change?", p: [
            "No. 1 point per level (up to 20 per character a week), 10 for reaching level 60, 5 per achievement (no limit) and 1 per 10 honorable kills (up to 10 per character a week).",
          ] },
        ],
      },
      "zh-tw": {
        title: "地城與團隊副本會計入分數嗎？",
        summary: "從 12 月 10 日第 4 週開始計入。一週開始時已達 60 級的角色，每擊殺 1 次 60 級地城的最終首領得 2 分（每個角色每週最多 10 分），每擊殺 1 個團隊副本首領得 1 分。在地城與團隊副本獲得的成就仍照常算進成就分數。",
        sections: [
          { h: "計算哪些項目？", p: [
            "60 級地城的最終首領每擊殺 1 次得 2 分，每個角色每週最多 10 分。較低等級的地城不計分，因為 60 級角色幾分鐘就能單人通關。",
            "計分的地城共 7 個：黑石深淵、黑石塔下層、黑石塔上層、厄運之槌、通靈學院、斯坦索姆，以及 Forever 的新地城 Shaper's Terrace。厄運之槌與斯坦索姆在統計中只有一個首領，必須擊殺該首領（戈多克大王、瑞文戴爾男爵）才會計分。",
            "團隊副本首領每擊殺 1 個得 1 分。團隊副本每週重置進度鎖定，同一個首領每週最多算 1 次。",
            "只計算一週開始時已達 60 級的角色。升到 60 級途中打的地城已經算在等級分數裡。",
          ] },
          { h: "擊殺次數從哪裡讀取？", p: [
            "暴雪公開 API 的角色統計中，「地城與團隊副本」列有每個首領的累計擊殺次數。分數是一週開始時與現在的差距，和榮譽擊殺的算法相同。",
            "統計會在週一與週四更新時讀取。更新時正在上線的角色，會在下線後的下一次更新反映。",
          ] },
          { h: "其他分數有變嗎？", p: [
            "沒有。每 1 級得 1 分（每個角色每週最多 20 分），達到 60 級得 10 分，每個成就得 5 分（無上限），每 10 次榮譽擊殺得 1 分（每個角色每週最多 10 分）。",
          ] },
        ],
      },
    },
  },
  // The two questions most searched for (site-watch, 2026-11): faction ratio and player count. The
  // numbers come from the last update (lib/answers-live.ts adds them to the page); this text holds
  // only what doesn't change between updates. The creation-lock section restates Blizzard's EU forum
  // post of 2026-11-10 (Kaivax, "PvP Faction Balance Updates"); change it when Blizzard changes the locks.
  {
    slug: "horde-alliance-ratio",
    updated: "2026-12-03",
    related: ["/population/", "/factions/"],
    text: {
      ko: {
        title: "와우 포에버 호드와 얼라이언스 비율은 어떻게 되나요?",
        summary: "Guild March는 등록 길드의 현재 길드원을 월·목요일마다 세어 지역과 서버 종류(PvP, 일반)별 호드와 얼라이언스 비율을 냅니다. 최신 비율은 인구 페이지에서 볼 수 있습니다. 서버 전체가 아니라 등록 길드 표본이라 실제 비율과 다를 수 있습니다.",
        sections: [
          { h: "비율은 어떻게 셌나요?", p: [
            "Guild March에 등록된 길드의 현재 길드원 전체를 블리자드 공개 API로 읽고, 길드의 진영으로 호드와 얼라이언스를 나눕니다. 그래서 길드원이 많은 길드의 비중이 큽니다.",
            "부캐도 한 명으로 셉니다. 길드가 없는 캐릭터와 등록하지 않은 길드는 빠지고, 제외를 요청한 길드도 뺍니다. 캐릭터가 100명 미만인 묶음은 숫자가 크게 흔들려 싣지 않습니다.",
          ] },
          { h: "호드 생성 제한은 어디에 걸려 있나요?", p: [
            "블리자드는 11월 10일 공지에서 PvP 서버의 캐릭터 생성을 지역마다 인구가 많은 진영 쪽으로 점점 어렵게 한다고 밝혔습니다. 공지 당시 대상은 북미 PvP 서버의 호드와 유럽 RP-PvP 서버의 얼라이언스였고, 유럽 PvP, 한국, 대만은 공지에 나오지 않습니다.",
            "목표는 50/50에 가깝게 맞추는 것이고, 공지 당시 가장 기운 지역도 약 55/45였다고 합니다. 언제 풀리는지는 밝히지 않았고, 인구가 바뀌면 제한 진영이 반대로 바뀔 수 있습니다. 지금 상태는 게임의 캐릭터 생성 화면이나 블리자드 공지에서 확인해 주세요.",
            "Guild March의 비율은 등록 길드 표본이라 블리자드가 말한 서버 전체 비율과 다릅니다. 표본에서 한 진영이 많아 보여도 그 지역에 생성 제한이 걸렸다는 뜻은 아닙니다.",
          ] },
          { h: "PvP 서버와 일반 서버를 왜 따로 보나요?", p: [
            "진영 간 전투가 있는 PvP 서버와 없는 일반 서버는 진영 쏠림이 다르게 나타날 수 있어 섞지 않고 따로 셉니다.",
            "지역도 따로입니다. 한국, 대만, 북미, 유럽은 서로 다른 서버 묶음이라 한 지역의 비율이 다른 지역에 맞지 않습니다.",
          ] },
          { h: "진영 비교 페이지와는 무엇이 다른가요?", p: [
            "이 비율은 사람 수입니다. 진영 비교 페이지는 그 주에 순위에 오른 길드의 활동 인원과 인원당 점수를 비교합니다. 사람이 많은 진영과 그 주에 더 잘한 진영은 다를 수 있습니다.",
          ] },
          { h: "비율은 언제 바뀌나요?", p: [
            "월요일과 목요일 08:00(한국 시간)에 다시 셉니다. 새 길드가 등록되거나 길드원이 바뀌면 다음 갱신에 반영됩니다.",
          ] },
        ],
      },
      en: {
        title: "What is the Horde vs Alliance ratio in WoW: Forever?",
        summary: "Guild March counts the current members of registered guilds every Monday and Thursday and gives the Horde and Alliance share for each region and realm type (PvP, Normal). The latest shares are on the population page. It's a sample of registered guilds, not whole realms, so the real ratio can differ.",
        sections: [
          { h: "How is the ratio counted?", p: [
            "Every current member of each guild registered on Guild March is read from Blizzard's public API and counted under the guild's faction, so large guilds weigh more.",
            "Alts count as characters too. Characters without a guild and guilds that aren't registered are left out, as are guilds that asked to be removed. Groups under 100 characters aren't shown, since one guild would swing them.",
          ] },
          { h: "Where is Horde character creation locked?", p: [
            "In a November 10 post, Blizzard said character creation on PvP realms becomes increasingly difficult for the more populous faction in each region. At the time that meant Horde on North American PvP and Alliance on EU Roleplay-PvP. EU PvP, Korea and Taiwan weren't named.",
            "The goal is as close to 50/50 as possible, and Blizzard said even the most extreme region was then at roughly 55/45. No end date was given, and the locked side can flip as populations shift. Check character creation in the game or Blizzard's posts for the current state.",
            "Guild March's ratio is a sample of registered guilds, so it differs from the realm-wide split Blizzard describes. A faction looking bigger in the sample doesn't mean creation is locked in that region.",
          ] },
          { h: "Why are PvP and Normal realms counted separately?", p: [
            "Factions can lean differently on PvP realms, where the factions fight, than on Normal realms, so they're never mixed.",
            "Regions are separate too. Korea, Taiwan, NA and EU are different sets of realms, so one region's ratio says nothing about another's.",
          ] },
          { h: "How is this different from the faction page?", p: [
            "This ratio counts people. The faction page compares the active members and points per member of guilds ranked that week. The faction with more players isn't always the one that did better that week.",
          ] },
          { h: "When does the ratio change?", p: [
            "It's counted again every Monday and Thursday at 08:00 KST (Sunday and Wednesday 3 PM PT). New guilds and roster changes show up at the next update.",
          ] },
        ],
      },
      "zh-tw": {
        title: "WoW: Forever 部落與聯盟比例是多少？",
        summary: "Guild March 每週一、週四統計已登記公會的現有成員，依地區與伺服器類型（PvP、一般）算出部落與聯盟的比例。最新比例請看人口頁面。這是已登記公會的樣本，不是整個伺服器，實際比例可能不同。",
        sections: [
          { h: "比例是怎麼算的？", p: [
            "以暴雪公開 API 讀取 Guild March 已登記公會的所有現有成員，依公會陣營分成部落與聯盟，所以成員多的公會比重較大。",
            "分身也算一名角色。沒有公會的角色、未登記的公會，以及申請移除的公會都不計入。角色未滿 100 名的組別數字波動太大，不予列出。",
          ] },
          { h: "部落角色建立限制在哪裡？", p: [
            "暴雪在 11 月 10 日的公告中表示，PvP 伺服器會讓各地區人口較多的陣營越來越難建立角色。公告當時的對象是美服 PvP 伺服器的部落，以及歐服 RP-PvP 伺服器的聯盟；歐服 PvP、韓服、台服沒有在公告中提到。",
            "目標是盡量接近 50/50，暴雪說公告當時最不平衡的地區也大約是 55/45。沒有公布解除時間，人口改變時，受限的陣營也可能反過來。目前的狀態請在遊戲的角色建立畫面或暴雪公告確認。",
            "Guild March 的比例是已登記公會的樣本，和暴雪所說的整體伺服器比例不同。樣本中某個陣營看起來較多，不代表該地區有建立限制。",
          ] },
          { h: "為什麼 PvP 與一般伺服器分開看？", p: [
            "有陣營戰鬥的 PvP 伺服器與一般伺服器，陣營偏向可能不同，所以不混在一起，分開計算。",
            "地區也分開。韓服、台服、美服、歐服是不同的伺服器群，一個地區的比例不能套用到另一個地區。",
          ] },
          { h: "和陣營比較頁有什麼不同？", p: [
            "這個比例是人數。陣營比較頁比較的是當週上榜公會的活躍人數與每人分數。人多的陣營不一定是當週表現較好的陣營。",
          ] },
          { h: "比例什麼時候更新？", p: [
            "每週一、週四 07:00（台灣時間）重新統計。新登記的公會與成員變動會在下次更新時反映。",
          ] },
        ],
      },
    },
  },
  {
    slug: "player-count",
    updated: "2026-11-28",
    related: ["/population/", "/characters/"],
    text: {
      ko: {
        title: "와우 포에버 인구수는 몇 명인가요?",
        summary: "블리자드는 WoW 포에버의 서버별 인구수를 공개하지 않아 정확한 전체 인구수는 알 수 없습니다. Guild March는 등록 길드의 캐릭터를 월·목요일마다 세어 지역별 인원과 레벨 분포를 보여 줍니다. 전체 인구가 아니라 그 일부를 센 숫자입니다.",
        sections: [
          { h: "Guild March의 숫자는 무엇을 센 건가요?", p: [
            "Guild March에 등록된 길드의 현재 길드원을 블리자드 공개 API로 셉니다. 사람 수가 아니라 캐릭터 수라서 한 사람의 부캐도 따로 셉니다.",
            "길드가 없는 캐릭터, 등록하지 않은 길드, 제외를 요청한 길드는 들어가지 않습니다. 그래서 실제 인구보다 적고, 활발한 길드 쪽으로 치우칩니다.",
          ] },
          { h: "10레벨 미만 캐릭터도 세나요?", p: [
            "길드 명단에 있으면 인원과 레벨 분포에는 들어갑니다. 다만 10레벨 미만은 공개 프로필이 없어 명예 킬과 최근 접속 같은 항목에서는 빠집니다.",
          ] },
          { h: "다른 인구 사이트와 숫자가 왜 다른가요?", p: [
            "사이트마다 세는 대상이 다릅니다. Guild March는 등록 길드의 명단만 셉니다. 다른 방식으로 센 숫자와는 크기가 다를 수 있으니, 같은 사이트 안에서 지역끼리, 주차끼리 비교하는 데 쓰는 게 좋습니다.",
          ] },
          { h: "숫자는 언제 바뀌나요?", p: [
            "월요일과 목요일 08:00(한국 시간)에 다시 셉니다. 길드가 새로 등록될수록 표본이 커집니다.",
          ] },
        ],
      },
      en: {
        title: "How many players does WoW: Forever have?",
        summary: "Blizzard doesn't publish population numbers for WoW: Forever realms, so the exact total isn't known. Guild March counts the characters of registered guilds every Monday and Thursday and shows how many there are in each region and at which levels. It counts part of the population, not all of it.",
        sections: [
          { h: "What does Guild March count?", p: [
            "The current members of guilds registered on Guild March, read from Blizzard's public API. It counts characters, not people, so one player's alts count separately.",
            "Characters without a guild, guilds that aren't registered and guilds that asked to be removed aren't counted. So the number is lower than the real population and leans toward active guilds.",
          ] },
          { h: "Are characters under level 10 counted?", p: [
            "They count toward totals and the level spread if they're on a guild roster. Characters under 10 have no public profile, though, so they're left out of honorable kills and recent logins.",
          ] },
          { h: "Why do other population sites show different numbers?", p: [
            "Each site counts something different. Guild March counts only the rosters of registered guilds. Its numbers can be a different size from ones counted another way, so they're best for comparing regions or weeks with each other on this site.",
          ] },
          { h: "When do the numbers change?", p: [
            "They're counted again every Monday and Thursday at 08:00 KST (Sunday and Wednesday 3 PM PT). The sample grows as more guilds register.",
          ] },
        ],
      },
      "zh-tw": {
        title: "WoW: Forever 有多少玩家？",
        summary: "暴雪沒有公布 WoW: Forever 各伺服器的人口數，所以無法得知確切的總人數。Guild March 每週一、週四統計已登記公會的角色，顯示各地區的人數與等級分布。這只是人口的一部分，不是全部。",
        sections: [
          { h: "Guild March 統計的是什麼？", p: [
            "以暴雪公開 API 讀取 Guild March 已登記公會的現有成員。統計的是角色數不是人數，同一位玩家的分身會分開計算。",
            "沒有公會的角色、未登記的公會，以及申請移除的公會都不計入。因此數字比實際人口少，也偏向活躍的公會。",
          ] },
          { h: "10 級以下的角色也算嗎？", p: [
            "只要在公會名單上，就會計入人數與等級分布。但 10 級以下的角色沒有公開資料，所以不計入榮譽擊殺與最近登入。",
          ] },
          { h: "為什麼和其他人口網站的數字不同？", p: [
            "每個網站統計的對象不同。Guild March 只統計已登記公會的名單。和其他方式算出的數字大小可能不同，比較適合在本站內比較地區之間或週次之間的變化。",
          ] },
          { h: "數字什麼時候更新？", p: [
            "每週一、週四 07:00（台灣時間）重新統計。登記的公會越多，樣本就越大。",
          ] },
        ],
      },
    },
  },
  // Questions found in search suggestions (2026-12-02) that the population and roster data can
  // answer: level 60 and leveling speed, honorable kills on PvP realms, guild size. Current numbers
  // come from lib/answers-live.ts; the speeds are from the leveling report measured 2026-11-17 to 20.
  {
    slug: "leveling-speed",
    updated: "2026-12-03",
    related: ["/population/", "/insights/leveling-pace-2026-11/"],
    text: {
      ko: {
        title: "와우 포에버 60레벨은 몇 명이고, 레벨업은 얼마나 빠른가요?",
        metaTitle: "와우 포에버 60레벨 인원과 레벨업 속도",
        summary: "Guild March는 등록 길드 캐릭터의 레벨을 월·목요일마다 세어 60레벨 수와 레벨대 분포를 보여 줍니다. 11월 17~20일 측정에서 50레벨대 캐릭터는 3일에 중앙값 4~5레벨을 올렸고, 가장 빠른 10%는 일주일에 14~16레벨 속도였습니다.",
        sections: [
          { h: "레벨업은 얼마나 빠른가요?", p: [
            "같은 캐릭터를 11월 17일과 20일 아침에 두 번 읽어 3일 동안 오른 레벨을 셌습니다. 중앙값은 50레벨대 4~5레벨, 40레벨대 4레벨, 30레벨대 3레벨, 20레벨대 1~2레벨이고, 10레벨대는 절반 넘게 한 레벨도 오르지 않았습니다.",
            "높은 레벨이 게임에서 더 빨리 오른다는 뜻은 아닙니다. 많이 플레이하는 사람이 이미 높은 레벨에 가 있고, 낮은 레벨대에는 세워 둔 부캐가 많이 섞여 있습니다.",
            "가장 빠른 10%는 50레벨대가 3일에 7레벨, 40레벨대가 6레벨로, 일주일이면 14~16레벨입니다. 이 속도를 그대로 이어 가면 40레벨에서 60레벨까지 1주 반 남짓입니다(단순 계산).",
          ] },
          { h: "60레벨까지 몇 시간이 걸리나요?", p: [
            "플레이 시간은 공개 데이터에 없어서 Guild March는 시간으로는 알 수 없습니다. 위 숫자는 달력 기준으로 며칠 동안 몇 레벨이 올랐는지입니다.",
          ] },
          { h: "무엇을 셌나요?", p: [
            "Guild March에 등록된 길드의 현재 길드원을 블리자드 공개 API로 읽습니다. 사람이 아니라 캐릭터를 세므로 부캐도 따로 셉니다.",
            "길드가 없는 캐릭터와 등록하지 않은 길드는 빠집니다. 길드에 속한 캐릭터만 보므로 전체 평균보다 활발한 쪽으로 치우칠 수 있습니다.",
          ] },
          { h: "레벨은 길드 순위 점수에 어떻게 들어가나요?", p: [
            "주가 시작될 때와 비교해 1레벨에 1점이고, 한 캐릭터가 한 주에 얻는 레벨 점수는 20점까지입니다. 60레벨에 닿으면 캐릭터당 한 번 10점을 따로 받습니다.",
          ] },
          { h: "숫자는 언제 바뀌나요?", p: [
            "월요일과 목요일 08:00(한국 시간)에 다시 셉니다. 접속 중인 캐릭터의 레벨은 로그아웃한 뒤에 반영됩니다.",
          ] },
        ],
      },
      en: {
        title: "How many WoW: Forever players are level 60, and how fast do they level?",
        metaTitle: "WoW: Forever level 60 count and leveling speed",
        summary: "Guild March counts the levels of characters in registered guilds every Monday and Thursday and shows how many are level 60 and how the rest spread across levels. Measured from November 17 to 20, characters in their 50s gained a median of 4 to 5 levels in 3 days, and the fastest 10% were on pace for 14 to 16 levels a week.",
        sections: [
          { h: "How fast do characters level?", p: [
            "The same characters were read on the mornings of November 17 and 20 and the levels gained in those 3 days counted. The median was 4 to 5 levels in the 50s, 4 in the 40s, 3 in the 30s and 1 to 2 in the 20s. More than half of the characters in their teens gained no level at all.",
            "That doesn't mean higher levels go faster in the game. The people who play most are already high, and the low bands are full of parked alts.",
            "The fastest 10% gained 7 levels in 3 days in the 50s and 6 in the 40s, which is 14 to 16 levels a week. At that pace, level 40 to 60 takes a little over a week and a half (a simple projection).",
          ] },
          { h: "How many hours does it take to reach 60?", p: [
            "Play time isn't in the public data, so Guild March can't tell hours. The numbers above are levels gained over calendar days.",
          ] },
          { h: "What is counted?", p: [
            "The current members of guilds registered on Guild March, read from Blizzard's public API. It counts characters, not people, so alts count separately.",
            "Characters without a guild and guilds that aren't registered are left out. Only guild members are counted, so the numbers can lean more active than the whole game.",
          ] },
          { h: "How do levels count toward guild ranks?", p: [
            "Each level gained since the week started is 1 point, up to 20 per character a week. Reaching level 60 adds 10 points, once per character.",
          ] },
          { h: "When do the numbers change?", p: [
            "They're counted again every Monday and Thursday at 08:00 KST (Sunday and Wednesday 3 PM PT). Characters who are logged in show their new level after they log out.",
          ] },
        ],
      },
      "zh-tw": {
        title: "WoW: Forever 有多少 60 級角色？升級速度多快？",
        summary: "Guild March 每週一、週四統計已登記公會角色的等級，顯示 60 級的人數與各等級帶的分布。11 月 17 日到 20 日的測量中，50 多級的角色 3 天內升級的中位數是 4 到 5 級，最快的 10% 則是一週 14 到 16 級的速度。",
        sections: [
          { h: "升級速度有多快？", p: [
            "在 11 月 17 日與 20 日早上讀取同一批角色兩次，計算 3 天內升了幾級。中位數是 50 多級 4 到 5 級、40 多級 4 級、30 多級 3 級、20 多級 1 到 2 級；10 多級的角色有一半以上一級都沒升。",
            "這不代表高等級在遊戲裡升得比較快。玩得最多的人已經在高等級，低等級帶則混了很多暫時放著的分身。",
            "最快的 10% 在 50 多級是 3 天 7 級、40 多級是 6 級，換算一週 14 到 16 級。照這個速度，從 40 級到 60 級大約一週半多一點（單純推算）。",
          ] },
          { h: "升到 60 級要花幾個小時？", p: [
            "公開資料裡沒有遊戲時間，所以 Guild March 無法以小時計算。上面的數字是以日曆天數計算的升級數。",
          ] },
          { h: "統計的是什麼？", p: [
            "以暴雪公開 API 讀取 Guild March 已登記公會的現有成員。統計的是角色數不是人數，分身會分開計算。",
            "沒有公會的角色與未登記的公會不計入。因為只看公會成員，數字可能比整體平均更偏向活躍玩家。",
          ] },
          { h: "等級怎麼計入公會排名分數？", p: [
            "和每週開始時相比，每升 1 級得 1 分，每個角色每週最多 20 分。達到 60 級時，每個角色另外得一次 10 分。",
          ] },
          { h: "數字什麼時候更新？", p: [
            "每週一、週四 07:00（台灣時間）重新統計。上線中的角色會在登出後反映新等級。",
          ] },
        ],
      },
    },
  },
  {
    slug: "pvp-honor-kills",
    updated: "2026-12-03",
    related: ["/badges/honor/", "/insights/honor-kills-2026-11/", "/population/"],
    text: {
      ko: {
        title: "와우 포에버 PvP 서버에서는 명예 킬이 얼마나 쌓이나요?",
        summary: "Guild March는 등록 길드 캐릭터의 누적 명예 킬을 월·목요일마다 읽어 지역과 서버 종류별로 보여 줍니다. 명예 킬은 PvP 서버의 60레벨 캐릭터에게 몰려 있고, 일반 서버에서는 드뭅니다.",
        sections: [
          { h: "명예 킬과 명예 점수는 같은 건가요?", p: [
            "다릅니다. 명예 킬은 다른 진영 플레이어를 처치한 횟수로, 캐릭터 공개 프로필에 누적 수가 나옵니다. Guild March가 세는 것은 이 명예 킬뿐입니다.",
            "게임 안에서 명예 아이템을 사는 데 쓰는 명예 점수는 Guild March가 세지 않습니다. 이 사이트의 '명예 점수'는 명예 킬로 계산한 길드 순위 점수입니다.",
          ] },
          { h: "60레벨이 되면 얼마나 늘어나나요?", p: [
            "11월 17~20일 측정에서 북미 PvP 서버의 60레벨 캐릭터는 4명 중 1명이 3일 만에 명예 킬 100회를 넘겼습니다. 같은 서버 전체로는 4.7%뿐이었습니다.",
            "한국 PvP 서버는 같은 3일 동안 100킬을 넘긴 캐릭터가 없었습니다. 당시 60레벨 비율이 2.0%로 북미 PvP 서버(4.8%)의 절반 이하여서, 만렙 구간의 전투가 적었던 것으로 보입니다.",
          ] },
          { h: "PvP 길드 순위는 어디서 보나요?", p: [
            "길드 순위 점수에는 명예 킬 10회마다 1점이 들어갑니다. 한 캐릭터가 한 주에 얻는 명예 점수는 10점, 곧 100킬까지라 한 사람이 혼자 끌어올리지는 못합니다.",
            "주가 마감되면 리그마다 인원당 명예 점수가 가장 높은 길드가 '명예 1위' 배지를 받습니다. 배지 페이지에서 지난주 명예 1위 길드를 볼 수 있습니다.",
          ] },
          { h: "숫자를 볼 때 무엇을 주의해야 하나요?", p: [
            "10레벨 미만 캐릭터는 공개 프로필이 없어 명예 킬을 읽지 못하고 빠집니다. 서버 종류는 캐릭터가 속한 길드의 서버로 정합니다.",
            "명예 킬은 로그아웃한 뒤에 공개 프로필에 반영됩니다. 갱신 시각에 접속 중이면 다음 갱신에 한꺼번에 들어갑니다. 갱신은 월요일과 목요일 08:00(한국 시간)입니다.",
          ] },
        ],
      },
      en: {
        title: "How many honorable kills do WoW: Forever players get on PvP realms?",
        metaTitle: "WoW: Forever honorable kills on PvP realms",
        summary: "Guild March reads the lifetime honorable kills of characters in registered guilds every Monday and Thursday and shows them by region and realm type. Honorable kills are concentrated on level 60 characters on PvP realms and are rare on Normal realms.",
        sections: [
          { h: "Are honorable kills the same as honor points?", p: [
            "No. Honorable kills are how many enemy players a character has killed, and the lifetime count is on the character's public profile. That count is all Guild March reads.",
            "Guild March doesn't count the honor points you spend on honor gear in the game. The \"honor points\" on this site are guild rank points worked out from honorable kills.",
          ] },
          { h: "How much do kills go up at level 60?", p: [
            "Measured from November 17 to 20, one in four level 60 characters on NA PvP realms passed 100 honorable kills in 3 days, against 4.7% of all characters on the same realms.",
            "On Korean PvP realms no character passed 100 kills in those 3 days. Only 2.0% were level 60 there at the time, less than half of NA PvP's 4.8%, so there was little endgame fighting yet.",
          ] },
          { h: "Where can I see PvP guild rankings?", p: [
            "Guild rank points include 1 point per 10 honorable kills, up to 10 points (100 kills) per character a week, so no single player can carry a guild.",
            "When a week closes, the guild with the most honor points per member in each league gets the Top in honor badge. The badge page lists last week's holders.",
          ] },
          { h: "What should I keep in mind when reading the numbers?", p: [
            "Characters under level 10 have no public profile, so their kills can't be read and they're left out. The realm type is the one of the character's guild.",
            "Honorable kills reach the public profile after the character logs out. A character logged in at update time shows up in full at the next update. Updates run Monday and Thursday at 08:00 KST (Sunday and Wednesday 3 PM PT).",
          ] },
        ],
      },
      "zh-tw": {
        title: "WoW: Forever PvP 伺服器的榮譽擊殺有多少？",
        summary: "Guild March 每週一、週四讀取已登記公會角色的累計榮譽擊殺，依地區與伺服器類型顯示。榮譽擊殺集中在 PvP 伺服器的 60 級角色，一般伺服器很少。",
        sections: [
          { h: "榮譽擊殺和榮譽點數一樣嗎？", p: [
            "不一樣。榮譽擊殺是擊殺敵對陣營玩家的次數，角色公開資料裡有累計數字。Guild March 只計算這個榮譽擊殺。",
            "遊戲中用來購買榮譽裝備的榮譽點數，Guild March 不計算。本站的「榮譽分數」是用榮譽擊殺算出的公會排名分數。",
          ] },
          { h: "到 60 級後會增加多少？", p: [
            "11 月 17 日到 20 日的測量中，美服 PvP 伺服器的 60 級角色每 4 名就有 1 名在 3 天內超過 100 次榮譽擊殺；同伺服器全體只有 4.7%。",
            "韓服 PvP 伺服器在同樣 3 天內沒有角色超過 100 次。當時那裡的 60 級比例只有 2.0%，不到美服 PvP（4.8%）的一半，滿級的戰鬥還不多。",
          ] },
          { h: "在哪裡看 PvP 公會排名？", p: [
            "公會排名分數中，每 10 次榮譽擊殺得 1 分，每個角色每週最多 10 分（100 次），所以一個人無法獨自拉高公會分數。",
            "每週結束時，各組每人榮譽分數最高的公會會得到「榮譽第一」徽章。徽章頁面可以看到上週的得主。",
          ] },
          { h: "看數字時要注意什麼？", p: [
            "未滿 10 級的角色沒有公開資料，讀不到榮譽擊殺，所以不計入。伺服器類型以角色所屬公會的伺服器為準。",
            "榮譽擊殺會在登出後反映到公開資料。更新時正在上線的角色，會在下次更新時一次計入。每週一、週四 07:00（台灣時間）更新。",
          ] },
        ],
      },
    },
  },
  {
    slug: "guild-size",
    updated: "2026-12-06",
    related: ["/guilds/", "/insights/guild-size-and-leagues-2026-11/", "/ranks/"],
    text: {
      ko: {
        title: "와우 포에버 길드는 보통 몇 명인가요?",
        summary: "Guild March는 매주 목요일 주가 시작될 때 등록 길드의 명단 인원을 셉니다. 순위에는 명단 인원이 아니라 그 주에 접속한 10레벨 이상 활동 인원이 쓰이고, 활동 인원 5명부터 순위에 오릅니다.",
        sections: [
          { h: "몇 명부터 길드 순위에 오르나요?", p: [
            "그 주에 접속한 10레벨 이상 길드원이 5명 이상이면 순위에 오릅니다. 활동 인원 5~19명은 소 리그, 20~49명은 중 리그, 50명 이상은 대 리그에서 겨룹니다.",
            "리그는 매주 활동 인원으로 다시 정하므로 길드가 커지거나 줄면 다음 주에 다른 리그로 옮깁니다.",
          ] },
          { h: "작은 길드는 순위에서 불리한가요?", p: [
            "아닙니다. 순위는 총점이 아니라 활동 인원당 점수로 매깁니다. 1주차 첫날 기준 인원당 점수 중앙값은 소 리그 2.71, 중 리그 3.02, 대 리그 3.14로 거의 같았습니다.",
          ] },
          { h: "명단 인원은 무엇을 센 건가요?", p: [
            "주가 시작될 때 블리자드 공개 API의 길드 명단에 있던 캐릭터 수입니다. 부캐와 10레벨 미만 캐릭터도 한 명으로 세므로 실제 사람 수보다 많습니다.",
            "명단 중 실제로 그 주에 접속하는 비율은 1주차 첫날 기준 50~60%였습니다.",
          ] },
          { h: "길드에는 최대 몇 명까지 들어갈 수 있나요?", p: [
            "캐릭터 1,000명입니다. 블리자드 고객지원의 월드 오브 워크래프트 안내(\"Can't Join Guild\", 2026년 12월 6일 확인)에 길드 인원 상한이 캐릭터 1,000명이고, 가득 찬 길드에는 들어갈 수 없다고 나와 있습니다. 사람 수가 아니라 캐릭터 수라서 부캐도 한 자리씩 차지합니다.",
            "WoW 포에버에 따로 다른 상한이 공지된 적은 없습니다. 클래식 계열은 길드를 만든 서버(또는 연결된 서버)의 캐릭터만 들어갈 수 있다는 조건이 더 붙습니다.",
          ] },
          { h: "숫자는 언제 바뀌나요?", p: [
            "명단 인원은 매주 목요일 08:00(한국 시간) 주가 시작될 때 정해집니다. 주중에 들어온 길드원은 다음 주부터 셉니다.",
          ] },
        ],
      },
      en: {
        title: "How big are WoW: Forever guilds?",
        summary: "Guild March counts the roster of each registered guild when the week starts every Thursday. Ranks use active members instead (level 10 and up and logged in that week), and a guild is ranked from 5 active members.",
        sections: [
          { h: "How many members does a guild need to be ranked?", p: [
            "A guild is ranked when at least 5 members of level 10 and up log in that week. 5 to 19 active members play in the small league, 20 to 49 in the medium league and 50 or more in the large league.",
            "Leagues are set again each week from active members, so a guild that grows or shrinks moves league the next week.",
          ] },
          { h: "Are small guilds at a disadvantage?", p: [
            "No. Ranks use points per active member, not total points. On the first day of week 1 the median points per member were 2.71 in the small league, 3.02 in the medium league and 3.14 in the large league, almost the same.",
          ] },
          { h: "What does the roster count include?", p: [
            "The characters on the guild roster in Blizzard's public API when the week starts. Alts and characters under level 10 count too, so it's more than the number of people.",
            "On the first day of week 1, 50 to 60% of roster characters had logged in that week.",
          ] },
          { h: "How many people can be in a guild?", p: [
            "1,000 characters. Blizzard Support's World of Warcraft article \"Can't Join Guild\" (checked December 6, 2026) gives a guild member limit of 1,000 characters, and a full guild can't take new members. It counts characters, not people, so alts take a place each.",
            "No separate limit has been announced for WoW: Forever. In the Classic games a character can also only join a guild from the realm it was made on or a connected realm.",
          ] },
          { h: "When do the numbers change?", p: [
            "Rosters are counted when the week starts, Thursday at 08:00 KST (Wednesday 3 PM PT). Members who join mid-week count from the next week.",
          ] },
        ],
      },
      "zh-tw": {
        title: "WoW: Forever 公會通常有多少人？",
        summary: "Guild March 在每週四一週開始時統計已登記公會的名單人數。排名用的則是活躍人數（10 級以上且當週上線的成員），活躍人數 5 名起就能上榜。",
        sections: [
          { h: "公會要幾個人才能上榜？", p: [
            "當週有 5 名以上 10 級以上的成員上線就能上榜。活躍 5 到 19 名在小型組、20 到 49 名在中型組、50 名以上在大型組競爭。",
            "分組每週依活躍人數重新決定，公會變大或變小時，下週就會換組。",
          ] },
          { h: "小公會在排名上吃虧嗎？", p: [
            "不會。排名看的是每位活躍成員的平均分數，不是總分。第 1 週第一天的每人分數中位數是小型組 2.71、中型組 3.02、大型組 3.14，幾乎一樣。",
          ] },
          { h: "名單人數算的是什麼？", p: [
            "一週開始時，暴雪公開 API 公會名單上的角色數。分身與未滿 10 級的角色也各算一名，所以會比實際人數多。",
            "第 1 週第一天，名單中當週有上線的比例是 50% 到 60%。",
          ] },
          { h: "一個公會最多可以有幾個人？", p: [
            "1,000 名角色。暴雪客服的魔獸世界說明（\"Can't Join Guild\"，2026 年 12 月 6 日查閱）寫明公會成員上限為 1,000 名角色，已滿的公會無法再加入。算的是角色而不是人數，所以分身也各佔一個名額。",
            "WoW: Forever 沒有另外公布不同的上限。經典版系列還有一個條件：角色只能加入在同一伺服器（或相連伺服器）建立的公會。",
          ] },
          { h: "數字什麼時候更新？", p: [
            "名單人數在每週四 07:00（台灣時間）一週開始時決定。週中加入的成員從下週開始計算。",
          ] },
        ],
      },
    },
  },
];
