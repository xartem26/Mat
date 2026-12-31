Object.assign(window.NOTES_CONTENT, {
  9: String.raw`
<ul>
  <li><strong>Числовая последовательность:</strong> функция натурального аргумента $f\colon \mathbb{N} \to \mathbb{R}$, которая каждому $n \in \mathbb{N}$ ставит в соответствие число $a_n = f(n)$. Обозначают $\{a_n\}$ или $a_1, a_2, \dots, a_n, \dots$</li>
  <li><strong>$\varepsilon$-окрестность точки $a$:</strong> интервал $U_\varepsilon(a) = (a - \varepsilon;\, a + \varepsilon)$, где $\varepsilon \gt 0$. Условие $x \in U_\varepsilon(a)$ равносильно $|x - a| \lt \varepsilon$.</li>
  <li><strong>Определение предела последовательности:</strong> число $a \in \mathbb{R}$ называется <em>пределом</em> последовательности $\{a_n\}$ (пишут $\lim\limits_{n \to \infty} a_n = a$ или $a_n \to a$ при $n \to \infty$), если для любого $\varepsilon \gt 0$ найдётся такой номер $N = N(\varepsilon) \in \mathbb{N}$, что для всех $n \gt N$ выполняется неравенство $|a_n - a| \lt \varepsilon$:
    $$\forall \varepsilon \gt 0 \;\; \exists N = N(\varepsilon) \in \mathbb{N} \;\; \forall n \gt N\colon \;\; |a_n - a| \lt \varepsilon.$$
    <em>Геометрический смысл:</em> в любой $\varepsilon$-окрестности точки $a$ лежат все члены последовательности, начиная с некоторого номера (вне $U_\varepsilon(a)$ может быть лишь конечное число членов).
  </li>
  <li><strong>Сходящаяся последовательность:</strong> последовательность, имеющая конечный предел.</li>
  <li><strong>Ограниченная последовательность:</strong> последовательность $\{a_n\}$, для которой существуют $m, M \in \mathbb{R}$ такие, что $\forall n \in \mathbb{N}\colon m \le a_n \le M$ (равносильно: $\exists C \gt 0 \; \forall n \in \mathbb{N}\colon |a_n| \le C$).</li>
  <li><strong>Основные свойства сходящихся последовательностей:</strong>
    <ol>
      <li><em>Единственность предела:</em> сходящаяся последовательность имеет единственный предел.</li>
      <li><em>Ограниченность:</em> всякая сходящаяся последовательность ограничена. (Обратное неверно: например, $a_n = (-1)^n$ ограничена, но предела не имеет.)</li>
      <li><em>Предел постоянной:</em> если $a_n = c = \text{const}$, то $\lim\limits_{n \to \infty} c = c$.</li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательства свойств 1 и 2</summary>
  <p><strong>1. Единственность.</strong> Пусть $a_n \to a$ и $a_n \to b$, причём $a \neq b$. Выберем $\varepsilon = \dfrac{|a - b|}{2} \gt 0$. По определению предела найдутся $N_1, N_2 \in \mathbb{N}$ такие, что $|a_n - a| \lt \varepsilon$ при $n \gt N_1$ и $|a_n - b| \lt \varepsilon$ при $n \gt N_2$. Возьмём $N = \max\{N_1, N_2\}$: для всех $n \gt N$ оба неравенства выполняются одновременно, откуда:</p>
  $$|a - b| = |(a - a_n) + (a_n - b)| \le |a_n - a| + |a_n - b| \lt \varepsilon + \varepsilon = |a - b|.$$
  <p>Получили противоречие $|a - b| \lt |a - b|$ (член $a_n$ не может одновременно лежать в непересекающихся окрестностях $U_\varepsilon(a)$ и $U_\varepsilon(b)$). Значит, $a = b$.</p>
  <p><strong>2. Ограниченность.</strong> Пусть $\lim\limits_{n \to \infty} a_n = a$. Положим $\varepsilon = 1$: тогда $\exists N \in \mathbb{N}$ такое, что $\forall n \gt N$ выполняется $|a_n - a| \lt 1$, т. е. $a - 1 \lt a_n \lt a + 1$. Положим $m = \min\{a_1, a_2, \dots, a_N, a - 1\}$ и $M = \max\{a_1, a_2, \dots, a_N, a + 1\}$. Тогда $m \le a_n \le M$ для всех $n \in \mathbb{N}$.</p>
</details>
<details class="note-details">
  <summary>Пример: доказать по определению $\lim\limits_{n \to \infty} \dfrac{2n + 3}{n + 1} = 2$</summary>
  <p>Зафиксируем произвольное $\varepsilon \gt 0$ и оценим разность:</p>
  $$\left|\frac{2n + 3}{n + 1} - 2\right| = \left|\frac{2n + 3 - 2n - 2}{n + 1}\right| = \frac{1}{n + 1} \lt \varepsilon \iff n + 1 \gt \frac{1}{\varepsilon} \iff n \gt \frac{1}{\varepsilon} - 1.$$
  <p>Возьмём $N = \max\left\{1,\; \left[\dfrac{1}{\varepsilon}\right]\right\}$ (где $[\,\cdot\,]$ — целая часть). Тогда $\forall n \gt N$ имеем $n \gt \dfrac{1}{\varepsilon} - 1$, следовательно $\left|\dfrac{2n+3}{n+1} - 2\right| \lt \varepsilon$. Значит, предел равен $2$.</p>
</details>
`,

  10: String.raw`
<ul>
  <li><strong>Определение:</strong> последовательность $\{\alpha_n\}$ называется <em>бесконечно малой</em> (б.м.п.), если её предел равен нулю ($\lim\limits_{n \to \infty} \alpha_n = 0$):
    $$\forall \varepsilon \gt 0 \;\; \exists N = N(\varepsilon) \in \mathbb{N} \;\; \forall n \gt N\colon \;\; |\alpha_n| \lt \varepsilon.$$
  </li>
  <li><strong>Свойства бесконечно малых последовательностей:</strong>
    <ol>
      <li><strong>Сумма и разность:</strong> алгебраическая сумма двух (и любого конечного числа) б.м.п. есть б.м.п.</li>
      <li><strong>Произведение на ограниченную:</strong> произведение б.м.п. на ограниченную последовательность есть б.м.п.</li>
      <li><em>Следствия из свойства 2:</em> произведение б.м.п. на постоянную $c$ есть б.м.п.; произведение двух (и любого конечного числа) б.м.п. есть б.м.п. (так как всякая б.м.п. сходится, а значит ограничена).</li>
    </ol>
  </li>
  <li><strong>Замечание о частном:</strong> отношение двух б.м.п. $\dfrac{\alpha_n}{\beta_n}$ ($\beta_n \neq 0$) представляет собой <em>неопределённость вида</em> $\left[\dfrac{0}{0}\right]$ — оно может быть б.м.п., сходиться к ненулевому числу, быть б.б.п. или вообще не иметь предела.</li>
</ul>
<details class="note-details">
  <summary>Доказательства свойств 1 и 2</summary>
  <p><strong>1. Сумма/разность.</strong> Пусть $\{\alpha_n\}$ и $\{\beta_n\}$ — б.м.п. Для любого $\varepsilon \gt 0$ найдутся $N_1, N_2 \in \mathbb{N}$ такие, что $|\alpha_n| \lt \dfrac{\varepsilon}{2}$ при $n \gt N_1$ и $|\beta_n| \lt \dfrac{\varepsilon}{2}$ при $n \gt N_2$. При $N = \max\{N_1, N_2\}$ для всех $n \gt N$ получаем:</p>
  $$|\alpha_n \pm \beta_n| \le |\alpha_n| + |\beta_n| \lt \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
  <p><strong>2. Произведение на ограниченную.</strong> Пусть $\{\alpha_n\}$ — б.м.п., а $\{b_n\}$ ограничена, т. е. $\exists C \gt 0 \; \forall n \in \mathbb{N}\colon |b_n| \le C$. Для любого $\varepsilon \gt 0$ возьмём число $\varepsilon_1 = \dfrac{\varepsilon}{C} \gt 0$: тогда $\exists N \in \mathbb{N} \; \forall n \gt N\colon |\alpha_n| \lt \dfrac{\varepsilon}{C}$. Отсюда при всех $n \gt N$:</p>
  $$|\alpha_n \cdot b_n| = |\alpha_n|\cdot|b_n| \lt \frac{\varepsilon}{C}\cdot C = \varepsilon.$$
</details>
<details class="note-details">
  <summary>Примеры: доказательство б.м.п. и неопределённость $[0/0]$</summary>
  <p><strong>1. Доказать, что $\alpha_n = \left(\dfrac{2}{5}\right)^n$ — б.м.п.</strong> Если $\varepsilon \ge 1$, то $\left(\frac{2}{5}\right)^n \lt \varepsilon$ при всех $n \ge 1$. Если $0 \lt \varepsilon \lt 1$, логарифмируем по основанию $\frac{2}{5} \lt 1$ (знак неравенства меняется): $\left(\frac{2}{5}\right)^n \lt \varepsilon \iff n \gt \log_{2/5}\varepsilon$. Берём $N = \max\left\{1,\; [\log_{2/5}\varepsilon]\right\}$ — при всех $n \gt N$ выполнено $|\alpha_n| \lt \varepsilon$.</p>
  <p><strong>2. Поведение $\left[\dfrac{0}{0}\right]$:</strong> при $\alpha_n = \frac{1}{n^2},\, \beta_n = \frac{1}{n}$ имеем $\frac{\alpha_n}{\beta_n} = \frac{1}{n} \to 0$; при $\alpha_n = \frac{2}{n},\, \beta_n = \frac{1}{n}$ имеем $\frac{\alpha_n}{\beta_n} = 2 \to 2$; при $\alpha_n = \frac{1}{n},\, \beta_n = \frac{1}{n^2}$ имеем $\frac{\alpha_n}{\beta_n} = n \to \infty$.</p>
</details>
`,

  11: String.raw`
<ul>
  <li><strong>Лемма (связь предела с б.м.п.):</strong> число $a$ является пределом последовательности $\{a_n\}$ тогда и только тогда, когда её можно представить в виде
    $$\lim_{n \to \infty} a_n = a \iff a_n = a + \alpha_n, \qquad \text{где } \{\alpha_n\} \text{ — б.м.п.}$$
  </li>
  <li><strong>Теорема (об арифметических операциях).</strong> Пусть последовательности $\{a_n\}$ и $\{b_n\}$ сходятся: $\lim\limits_{n \to \infty} a_n = a$ и $\lim\limits_{n \to \infty} b_n = b$ ($a, b \in \mathbb{R}$). Тогда сходятся их сумма, разность, произведение и частное (при $b \neq 0$), причём:
    <ol>
      <li>$\lim\limits_{n \to \infty} (a_n \pm b_n) = \lim\limits_{n \to \infty} a_n \pm \lim\limits_{n \to \infty} b_n = a \pm b$;</li>
      <li>$\lim\limits_{n \to \infty} (a_n \cdot b_n) = \lim\limits_{n \to \infty} a_n \cdot \lim\limits_{n \to \infty} b_n = a \cdot b$ (в частности, постоянный множитель можно выносить за знак предела: $\lim\limits_{n \to \infty} (c \cdot a_n) = c \cdot a$);</li>
      <li>$\lim\limits_{n \to \infty} \dfrac{a_n}{b_n} = \dfrac{\lim\limits_{n \to \infty} a_n}{\lim\limits_{n \to \infty} b_n} = \dfrac{a}{b}$, если $b \neq 0$ (и $b_n \neq 0$, начиная с некоторого номера).</li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство леммы и теоремы</summary>
  <p><strong>Лемма:</strong> $\lim\limits_{n \to \infty} a_n = a \iff \forall \varepsilon \gt 0 \; \exists N \; \forall n \gt N\colon |a_n - a| \lt \varepsilon \iff$ последовательность $\alpha_n = a_n - a$ является б.м.п. $\iff a_n = a + \alpha_n$.</p>
  <p>По лемме запишем $a_n = a + \alpha_n$ и $b_n = b + \beta_n$, где $\{\alpha_n\}, \{\beta_n\}$ — б.м.п.</p>
  <ol>
    <li><strong>Сумма/разность:</strong> $a_n \pm b_n = (a \pm b) + (\alpha_n \pm \beta_n)$. Так как $\alpha_n \pm \beta_n$ — б.м.п., по лемме $\lim\limits_{n \to \infty} (a_n \pm b_n) = a \pm b$.</li>
    <li><strong>Произведение:</strong> $a_n b_n = (a + \alpha_n)(b + \beta_n) = ab + (a\beta_n + b\alpha_n + \alpha_n\beta_n)$. Выражение в скобках — б.м.п. по свойствам б.м.п., значит по лемме $\lim\limits_{n \to \infty} (a_n b_n) = ab$.</li>
    <li><strong>Частное ($b \neq 0$):</strong>
      $$\frac{a_n}{b_n} - \frac{a}{b} = \frac{a_n b - a b_n}{b_n b} = \frac{(a + \alpha_n)b - a(b + \beta_n)}{b_n b} = \frac{1}{b_n b}\cdot(b\alpha_n - a\beta_n).$$
      Так как $b_n \to b \neq 0$, начиная с некоторого номера $|b_n| \gt \frac{|b|}{2}$, откуда $\left|\frac{1}{b_n b}\right| \lt \frac{2}{b^2}$ — последовательность $\left\{\frac{1}{b_n b}\right\}$ ограничена. Умножая её на б.м.п. $(b\alpha_n - a\beta_n)$, получаем б.м.п., значит $\lim\limits_{n \to \infty} \dfrac{a_n}{b_n} = \dfrac{a}{b}$.
    </li>
  </ol>
</details>
<details class="note-details">
  <summary>Примеры из конспекта</summary>
  <ol>
    <li>Раскрытие $\left[\dfrac{\infty}{\infty}\right]$ делением на старшую степень $n^2$:
      $$\lim_{n \to \infty} \frac{(3n - 1)(2n + 1)}{(2n + 1)^2 + (n - 2)^2} = \lim_{n \to \infty} \frac{6n^2 + n - 1}{5n^2 + 5} = \lim_{n \to \infty} \frac{6 + \frac{1}{n} - \frac{1}{n^2}}{5 + \frac{5}{n^2}} = \frac{6}{5}.$$
    </li>
    <li>С использованием суммы арифметической прогрессии:
      $$\lim_{n \to \infty} \frac{1 + 2 + \dots + n}{n^2 + 3} = \lim_{n \to \infty} \frac{n(n + 1)}{2(n^2 + 3)} = \lim_{n \to \infty} \frac{1 + \frac{1}{n}}{2\left(1 + \frac{3}{n^2}\right)} = \frac{1}{2}.$$
    </li>
  </ol>
</details>
`,

  12: String.raw`
<ul>
  <li><strong>Расходящаяся последовательность:</strong> последовательность, не имеющая конечного предела (она либо является бесконечно большой, либо не имеет предела вообще). Условие того, что число $a$ <em>не является</em> пределом $\{a_n\}$ (отрицание определения предела):
    $$\exists \varepsilon \gt 0 \;\; \forall N \in \mathbb{N} \;\; \exists n \gt N\colon \;\; |a_n - a| \ge \varepsilon.$$
  </li>
  <li><strong>Бесконечно большая последовательность (б.б.п.):</strong> последовательность $\{a_n\}$, для которой $\lim\limits_{n \to \infty} a_n = \infty$:
    $$\forall E \gt 0 \;\; \exists N = N(E) \in \mathbb{N} \;\; \forall n \gt N\colon \;\; |a_n| \gt E.$$
    Частные случаи с определённым знаком:
    <ul>
      <li>$\lim\limits_{n \to \infty} a_n = +\infty \iff \forall E \gt 0 \; \exists N \in \mathbb{N} \; \forall n \gt N\colon a_n \gt E$;</li>
      <li>$\lim\limits_{n \to \infty} a_n = -\infty \iff \forall E \gt 0 \; \exists N \in \mathbb{N} \; \forall n \gt N\colon a_n \lt -E$.</li>
    </ul>
  </li>
  <li><strong>Б.б.п. и неограниченные последовательности:</strong> всякая б.б.п. неограничена ($\forall A \gt 0 \; \exists n \in \mathbb{N}\colon |a_n| \gt A$), <em>но не всякая неограниченная является б.б.п.</em> Последовательность не является б.б.п., если $\exists A \gt 0 \; \forall N \in \mathbb{N} \; \exists n \gt N\colon |a_n| \le A$ (бесконечно много членов остаётся в отрезке $[-A; A]$). Пример: $a_n = n^{(-1)^n}$ ($1, 2, \frac{1}{3}, 4, \frac{1}{5}, \dots$) не ограничена, но не б.б.п.</li>
  <li><strong>Теорема (связь б.б.п. и б.м.п.):</strong>
    <ol>
      <li>Если $\{a_n\}$ — б.б.п. (и $a_n \neq 0$, начиная с некоторого номера), то $\left\{\dfrac{1}{a_n}\right\}$ — б.м.п.</li>
      <li>Если $\{\alpha_n\}$ — б.м.п. и $\alpha_n \neq 0$ (начиная с некоторого номера), то $\left\{\dfrac{1}{\alpha_n}\right\}$ — б.б.п.</li>
    </ol>
  </li>
  <li><strong>Основные неопределённости</strong> (где арифметические правила напрямую не применяются):
    $$\left[\frac{0}{0}\right], \qquad \left[\frac{\infty}{\infty}\right], \qquad [\infty - \infty], \qquad [0 \cdot \infty].$$
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство теоремы о связи б.б.п. и б.м.п.</summary>
  <p><strong>1. Из б.б.п. в б.м.п.:</strong> пусть $\{a_n\}$ — б.б.п. ($a_n \neq 0$). Для любого $\varepsilon \gt 0$ положим $E = \dfrac{1}{\varepsilon} \gt 0$. По определению б.б.п. $\exists N \in \mathbb{N}$ такое, что $\forall n \gt N\colon |a_n| \gt E = \dfrac{1}{\varepsilon}$, откуда $\left|\dfrac{1}{a_n}\right| \lt \varepsilon$. Значит, $\left\{\dfrac{1}{a_n}\right\}$ — б.м.п.</p>
  <p><strong>2. Из б.м.п. в б.б.п.:</strong> пусть $\{\alpha_n\}$ — б.м.п. ($\alpha_n \neq 0$). Для любого $E \gt 0$ положим $\varepsilon = \dfrac{1}{E} \gt 0$. По определению б.м.п. $\exists N \in \mathbb{N}$ такое, что $\forall n \gt N\colon |\alpha_n| \lt \varepsilon = \dfrac{1}{E}$, откуда $\left|\dfrac{1}{\alpha_n}\right| \gt E$. Значит, $\left\{\dfrac{1}{\alpha_n}\right\}$ — б.б.п.</p>
</details>
<details class="note-details">
  <summary>Примеры: неопределённость $[\infty - \infty]$ и расходящаяся $a_n = (-1)^n$</summary>
  <ol>
    <li><strong>Раскрытие $[\infty - \infty]$</strong> (домножение на сопряжённое):
      $$\lim_{n \to \infty} \big(\sqrt{n + 1} - \sqrt{n}\big) = \lim_{n \to \infty} \frac{(n + 1) - n}{\sqrt{n + 1} + \sqrt{n}} = \lim_{n \to \infty} \frac{1}{\sqrt{n + 1} + \sqrt{n}} = 0.$$
    </li>
    <li><strong>Последовательность $a_n = (-1)^n$ расходится:</strong> допустим, $\lim\limits_{n \to \infty} (-1)^n = a$. Возьмём $\varepsilon = 1$: начиная с некоторого $N$, одновременно должны выполняться $|1 - a| \lt 1$ (для чётных $n \gt N$) и $|-1 - a| \lt 1$ (для нечётных $n \gt N$). Тогда $2 = |1 - (-1)| \le |1 - a| + |a - (-1)| \lt 1 + 1 = 2$ — противоречие. Значит, предела нет.</li>
  </ol>
</details>
`
});