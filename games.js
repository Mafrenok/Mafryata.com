// The first choice is correct in the source. Shuffle a copy for each round.
const games = {
  gta: [
    ["Кто изображён на портрете?", "Тревор", "Майкл", "Франклин", "Тревор Филипс живёт в Сэнди-Шорс.", "gta2"],
    ["Как называется город, в котором проходит основная часть GTA V?", "Лос-Сантос", "Либерти-Сити", "Вайс-Сити", "Прототипом Лос-Сантоса стал Лос-Анджелес."],
    ["Кто замедляет время за рулём?", "Франклин", "Майкл", "Тревор", "Способность Франклина помогает вписаться в крутой поворот.", "gta1"],
    ["Как зовут ротвейлера Франклина?", "Чоп", "Ламар", "Уэйд", "С Чопом можно гулять и играть в мяч."],
    ["В каком штате находится Лос-Сантос?", "Сан-Андреас", "Леонида", "Либерти", "Лос-Сантос и округ Блэйн находятся в Сан-Андреасе.", "gta3"],
    ["Сколько героев можно переключать между собой в основной истории?", "Троих", "Двоих", "Четверых", "Это Майкл, Франклин и Тревор."],
    ["Как называется внутриигровая соцсеть, у которой Майкл посещает офис?", "Lifeinvader", "Bleeter", "Eyefind", "Майкл попадает в офис Lifeinvader по поручению Лестера."],
    ["Кто из героев живёт в особняке в Рокфорд-Хиллз в начале основной истории?", "Майкл", "Тревор", "Франклин", "В особняке с бассейном живёт семья Де Санта."],
    ["Как называется самая высокая гора в GTA V?", "Чилиад", "Гордо", "Джосайя", "К вершине Чилиад можно подняться по канатной дороге."],
    ["Кто помогает героям планировать ограбления?", "Лестер Крест", "Джимми Де Санта", "Симеон Етарян", "Лестер знаком с Майклом ещё до событий в Лос-Сантосе."]
  ],
  minecraft: [
    ["Какой это моб?", "Крипер", "Зомби", "Слизень", "Крипера можно узнать по четырём коротким ногам и зелёной окраске.", "mc1"],
    ["Что за блок на картинке?", "Изумрудная руда", "Алмазная руда", "Медная руда", "Зелёные вкрапления указывают на изумруды.", "mc2"],
    ["Какой моб вдохновил автора этой картинки?", "Эндермен", "Шалкер", "Хранитель", "У эндермена длинные конечности и фиолетовые глаза.", "mc3"],
    ["Из чего делают обычную рамку портала в Нижний мир?", "Обсидиан", "Плачущий обсидиан", "Чернит", "Плачущий обсидиан для такой рамки не подходит."],
    ["Сколько досок нужно для верстака?", "4", "6", "8", "Заполни досками все четыре ячейки крафта в инвентаре."],
    ["Что используют для приручения волка?", "Кость", "Пшеницу", "Яблоко", "Иногда нужно несколько костей, прежде чем появятся сердечки."],
    ["Где можно найти элитры в обычном выживании?", "На корабле Края", "В лесном особняке", "В подводной крепости", "Элитры висят в рамке на корабле у города Края."],
    ["Какой предмет меняет профессию свободного жителя на библиотекаря?", "Кафедра", "Книжная полка", "Стол зачарований", "Кафедра служит рабочим местом библиотекаря."],
    ["Какой эффект даёт маяк, чтобы быстрее копать?", "Спешка", "Скорость", "Сила", "Спешка ускоряет разрушение блоков."],
    ["Сколько книжных полок нужно для зачарований 30-го уровня?", "15", "10", "20", "Между столом и полками оставляют один блок воздуха."]
  ],
  cs2: [
    ["На какой карте есть дворец у площадки A и проход через коннектор в центр?", "Mirage", "Nuke", "Vertigo", "Песчаные стены и арки характерны для Mirage.", "cs2"],
    ["На какой карте есть площадки на разных этажах атомной станции?", "Nuke", "Ancient", "Anubis", "Верхний и нижний уровни Nuke соединены в том числе вентиляцией."],
    ["На какой карте к площадке B ведут верхние тоннели, а в центре стоят двойные двери?", "Dust II", "Inferno", "Office", "На Dust II из верхних тоннелей можно выйти прямо на площадку B.", "cs4"],
    ["Сколько игроков в одной полной команде в режиме «Премьер»?", "5", "4", "6", "В матче участвуют две команды по пять игроков."],
    ["Какой движок используется в CS2?", "Source 2", "GoldSrc", "Unreal Engine 5", "CS2 перешла на второе поколение движка Source."],
    ["Где находится знаменитый проход «Банан»?", "Inferno", "Mirage", "Office", "Изогнутая улица на Inferno ведёт к площадке B."],
    ["Сколько раундов нужно выиграть для победы в основное время в «Премьере»?", "13", "16", "10", "В основное время играют до 24 раундов. При 12 — 12 начинается овертайм."],
    ["Какой режим рассчитан на команды по два человека?", "Напарники", "Обычный", "Премьер", "В «Напарниках» встречаются две пары игроков."],
    ["На какой карте действие происходит на стройке небоскрёба?", "Vertigo", "Overpass", "Train", "На Vertigo видны краны, строительные леса и город далеко внизу."],
    ["Что меняет музыкальный набор в CS2?", "Музыку лучшего игрока раунда", "Цвет интерфейса", "Вид карты", "Набор включает мелодию MVP, которая звучит в конце раунда."]
  ]
};

const $ = id => document.getElementById(id);
const lobby = document.querySelector('.games-grid');
const cards = [...lobby.querySelectorAll('button')];
let key, deck, historyLog;
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function show(screen, target) {
  for (const el of [lobby, $('round'), $('finish')]) el.hidden = el !== screen;
  window.scrollTo(0, 0);
  target.focus({preventScroll:true});
}
function openQuiz(id) {
  key = id;
  deck = shuffle(games[id]);
  historyLog = [];
  $('game').textContent = cards[Object.keys(games).indexOf(id)].querySelector('h3').textContent;
  question();
}
function question() {
  const n = historyLog.length;
  const [title, right, b, c, note, image] = deck[n];
  $('prompt').textContent = title;
  $('counter').textContent = 'Вопрос ' + (n + 1) + ' из ' + deck.length;
  document.querySelector('progress').value = n + 1;
  $('scene').hidden = !image;
  if (image) $('scene').src = 'art/' + image + '.webp';
  $('feedback').replaceChildren();
  $('next').hidden = true;
  $('answers').replaceChildren();
  for (const choice of shuffle([right,b,c])) {
    const btn = document.createElement('button');
    btn.textContent = choice;
    btn.onclick = () => {
      if (historyLog.length !== n) return;
      historyLog.push({title,choice,right,note});
      for (const option of $('answers').children) {
        option.disabled = true;
        if (option.textContent === right) option.className = 'correct';
        else if (option === btn) option.className = 'wrong';
      }
      const verdict = document.createElement('strong');
      verdict.textContent = choice === right ? 'Верно! ' : 'Правильный ответ — ' + right + '. ';
      $('feedback').append(verdict, note);
      $('next').textContent = historyLog.length === deck.length ? 'Результат' : 'Далее →';
      $('next').hidden = false;
      $('next').focus({preventScroll:true});
      $('next').scrollIntoView({block:'nearest'});
    };
    $('answers').append(btn);
  }
  show($('round'), $('prompt'));
}
$('next').onclick = () => {
  if (historyLog.length < deck.length) return question();
  const errors = historyLog.filter(row => row.right !== row.choice);
  const score = deck.length - errors.length;
  $('points').textContent = score + ' из ' + deck.length;
  $('summary').textContent = $('game').textContent + (errors.length ? ' · Результат' : ' · Без ошибок!');
  $('record').textContent = '';
  try {
    const name = 'mafryata.best.' + key;
    const best = Math.max(score, Number(localStorage.getItem(name)) || 0);
    localStorage.setItem(name, best);
    $('record').textContent = 'Рекорд на этом устройстве — ' + best + ' из ' + deck.length;
  } catch { /* Storage may be disabled. */ }
  $('review').replaceChildren();
  if (errors.length) {
    const heading = document.createElement('h2');
    heading.textContent = 'Разбор ошибок';
    $('review').append(heading);
    for (const {title,choice,right,note} of errors) {
      const row = document.createElement('details');
      const label = document.createElement('summary');
      label.textContent = title;
      const explanation = document.createElement('p');
      explanation.textContent = 'Твой ответ — ' + choice + '. Верный ответ — ' + right + '. ' + note;
      row.append(label, explanation);
      $('review').append(row);
    }
  }
  show($('finish'), $('points'));
};
$('retry').onclick = () => openQuiz(key);
$('home').onclick = $('exit').onclick = () => {
  show(lobby, cards[Object.keys(games).indexOf(key)]);
  document.activeElement.scrollIntoView({block:'nearest'});
};
