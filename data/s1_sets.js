Object.assign(window.NOTES_CONTENT, {
  1: `
<ul>
  <li>
    <strong>Базовые понятия:</strong> множество — первичное понятие (совокупность элементов). Записи: $x \\in A$ (принадлежит), $x \\notin A$ (не принадлежит), $\\varnothing$ — пустое множество, $U$ — универсальное.
  </li>
  <li>
    <strong>Отношения:</strong>
    <ul>
      <li>Подмножество: $A \\subseteq B$, если каждый элемент $A$ принадлежит $B$.</li>
      <li>Равенство: $A = B \\iff (A \\subseteq B \\text{ и } B \\subseteq A)$.</li>
    </ul>
  </li>
  <li>
    <strong>Операции:</strong>
    <ul>
      <li>Объединение: $A \\cup B = \\{x \\mid x \\in A \\text{ или } x \\in B\\}$.</li>
      <li>Пересечение: $A \\cap B = \\{x \\mid x \\in A \\text{ и } x \\in B\\}$.</li>
      <li>Разность: $A \\setminus B = \\{x \\mid x \\in A \\text{ и } x \\notin B\\}$.</li>
      <li>Дополнение: $\\overline{A} = U \\setminus A = \\{x \\in U \\mid x \\notin A\\}$.</li>
      <li>Декартово произведение: $A \\times B = \\{(a, b) \\mid a \\in A, \\, b \\in B\\}$.</li>
    </ul>
  </li>
  <li>
    <strong>Основные свойства:</strong>
    <ul>
      <li>Коммутативность: $A \\cup B = B \\cup A$, $A \\cap B = B \\cap A$.</li>
      <li>Ассоциативность: $(A \\cup B) \\cup C = A \\cup (B \\cup C)$ (и аналогично для $\\cap$).</li>
      <li>Дистрибутивность: $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ и $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$.</li>
      <li>Законы де Моргана: $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ и $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$.</li>
    </ul>
  </li>
</ul>
`,

  2: `
<ul>
  <li>
    <strong>Принцип метода:</strong> чтобы доказать утверждение $P(n)$ для всех натуральных $n \\in \\mathbb{N}$ (или всех $n \\ge n_0$), нужно выполнить два шага:
    <ol>
      <li><strong>База индукции:</strong> проверить истинность $P(1)$ (или $P(n_0)$).</li>
      <li><strong>Индукционный шаг:</strong> предположить, что $P(k)$ верно для некоторого $k \\in \\mathbb{N}$ (индукционное предположение), и доказать, что отсюда следует истинность $P(k+1)$.</li>
    </ol>
  </li>
  <li>
    <strong>Вывод:</strong> если оба шага выполнены, утверждение $P(n)$ верно для всех $n \\in \\mathbb{N}$.
  </li>
  <li>
    <strong>Короткий пример:</strong> доказать $1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}$.
    <ol>
      <li>База ($n = 1$): $1 = \\frac{1 \\cdot 2}{2}$ — верно.</li>
      <li>Шаг: пусть $1 + \\cdots + k = \\frac{k(k+1)}{2}$. Прибавим $k + 1$ к обеим частям:
        $$1 + \\cdots + k + (k+1) = \\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}.$$
        Получили ту же формулу для $k+1$. Значит, равенство верно для всех $n \\in \\mathbb{N}$.
      </li>
    </ol>
  </li>
</ul>
`,

  3: `
<ul>
  <li>
    <strong>Формула:</strong> для любых чисел $a, b$ и любого $n \\in \\mathbb{N}$:
    $$(a+b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k} b^k = C_n^0 a^n + C_n^1 a^{n-1} b + \\cdots + C_n^n b^n,$$
    <p>где биномиальные коэффициенты $C_n^k = \\frac{n!}{k!(n-k)!}$ (причём $0! = 1$).</p>
  </li>
  <li>
    <strong>Свойства коэффициентов (нужны в доказательстве):</strong>
    <ul>
      <li>$C_n^0 = C_n^n = 1$;</li>
      <li>$C_n^k = C_n^{n-k}$ (симметрия);</li>
      <li>$C_n^{k-1} + C_n^k = C_{n+1}^k$ (тождество Паскаля).</li>
    </ul>
  </li>
</ul>
`
});
