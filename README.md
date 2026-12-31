# 孔明棋 Peg Solitaire

[English](#english)

點一顆珠子，它會跳過隔壁那顆，落進空洞，被跳過的就離場。32 顆珠子，最後只留一顆在正中央。

**線上玩：https://jeffcc.github.io/peg-solitaire/**

手機、平板、電腦的瀏覽器都能玩。也可以下載後直接開啟 `index.html`，不需安裝任何東西。

- 自動存檔，可以上一步、下一步、重播
- 過關紀錄會留下完整棋步，隨時展開重播
- 初級練習有五課：從三顆直線、2×3 方塊開始，學會把大棋盤切成六小塊
- 進度與紀錄只存在你自己的瀏覽器裡，不會上傳
- 中文語系的瀏覽器顯示中文，其他語系顯示英文；網址加 `?lang=zh` 或 `?lang=en` 可以指定

## 檢查

`node verify.cjs` 會驗證示範路線的 31 步都合法、每塊清完後其他位置不變，以及每一課都有解。

## 統計

網站用 GoatCounter 統計瀏覽次數。

---

## English

Tap a marble. It jumps over its neighbour into an empty hole, and the marble it jumped leaves the board. Start with 32 marbles and finish with just one, in the centre.

**Play online: https://jeffcc.github.io/peg-solitaire/**

It runs in any phone, tablet or computer browser. You can also download it and open `index.html` directly, with nothing to install.

- Saves automatically, with undo, redo and replay
- Solved games keep every move, so you can open and replay them at any time
- Five beginner lessons: start with a line of three and a 2×3 block, and learn to split the big board into six small chunks
- Your progress and records stay in your own browser and are never uploaded
- Shows Chinese in Chinese-language browsers and English in all others. Add `?lang=en` or `?lang=zh` to the address to choose

### Checks

`node verify.cjs` checks that all 31 moves of the demo route are legal, that clearing each of the first five chunks leaves every other hole unchanged, and that every lesson can be solved.

### Analytics

The site counts page views with GoatCounter.
