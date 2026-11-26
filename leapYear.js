'use strct';
const westernCalendarInput = document.getElementById('the-Western-calendar');
const judgeButton = document.getElementById('judge');
const resultDivision = document.getElementById('result-area');
const subWindow = document.getElementById('leap-year-area');
const openButton = document.getElementById('anchor');
const closeButton = document.getElementById('close')

//組み込み
judgeButton.addEventListener(
  'click',
  () => {
    const inputValue = westernCalendarInput.value;
    // ガード句 空欄
    if (inputValue.length === 0) {
      resultDivision.innerText = '';
      resultDivision.innerHTML += '<p>半角かつ1以上の整数で西暦を入力してください</p>';
      return;
    }
    
    const year = Number(inputValue);
    // ガード句　数値ではない/安全な整数ではない/1未満
    if (!Number.isFinite(year) || !Number.isSafeInteger(year) || year < 1) {
      resultDivision.innerText = '';
      resultDivision.innerHTML += '<p>半角かつ1以上の整数で西暦を入力してください</p>';
      return;
    }

    // 判定結果表示エリアの作成
    resultDivision.innerText = '';
    const heading = document.createElement('h3');
    heading.innerText = '判定結果';
    resultDivision.appendChild(heading);

    const paragraph = document.createElement('p');
    const result = leapYear(year);
    paragraph.innerText = result;
    resultDivision.appendChild(paragraph);
  }
);

// イベント検知の追加
westernCalendarInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter') {
      judgeButton.dispatchEvent(new Event('click'));
    }
  }
)

/**
 * 西暦の数値を渡すと閏年か平年かを返す関数
 * @param {number} year 判定したい西暦
 * @returns {string} 判定結果
 */
function leapYear(year) {
  let result = null;
  if (year % 400 === 0 || year % 4 === 0 && year % 100 !== 0) {
    result = (`西暦${year}年は、閏年です。`);
  } else {
    result = (`西暦${year}年は、平年です。`);
  }
  return result;
}

// サブウィンドウを開くためにclassを変更
openButton.addEventListener(
  'click',
  () => {
    subWindow.setAttribute('class', 'open');
  }
)

// サブウィンドウを閉じるためにclassを変更
closeButton.addEventListener(
  'click',
  () => {
    subWindow.setAttribute('class', 'close');
  }
)