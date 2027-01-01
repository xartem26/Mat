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
Object.assign(window.NOTES_CONTENT, {
  13: String.raw`
<ul>
  <li><strong>Монотонные последовательности:</strong> последовательность $\{a_n\}$ называется:
    <ul>
      <li><em>возрастающей</em>, если $\forall n \in \mathbb{N}\colon a_{n+1} \gt a_n$ (<em>неубывающей</em>, если $a_{n+1} \ge a_n$);</li>
      <li><em>убывающей</em>, если $\forall n \in \mathbb{N}\colon a_{n+1} \lt a_n$ (<em>невозрастающей</em>, если $a_{n+1} \le a_n$).</li>
    </ul>
    Все такие последовательности называются <em>монотонными</em> (возрастающие и убывающие — <em>строго монотонными</em>).
  </li>
  <li><strong>Ограниченность множества $X \subset \mathbb{R}$:</strong>
    <ul>
      <li>$X$ <em>ограничено сверху</em>, если $\exists M \in \mathbb{R}\; \forall x \in X\colon x \le M$ ($M$ — верхняя граница);</li>
      <li>$X$ <em>ограничено снизу</em>, если $\exists m \in \mathbb{R}\; \forall x \in X\colon x \ge m$ ($m$ — нижняя граница).</li>
    </ul>
  </li>
  <li><strong>Точные грани:</strong>
    <ul>
      <li><em>Точная верхняя грань</em> $M_0 = \sup X$ — наименьшая из всех верхних границ. Характеристическое свойство:
        $$M_0 = \sup X \iff 1)\;\forall x \in X\colon x \le M_0; \quad 2)\;\forall \varepsilon \gt 0\;\exists x_\varepsilon \in X\colon x_\varepsilon \gt M_0 - \varepsilon.$$
      </li>
      <li><em>Точная нижняя грань</em> $m_0 = \inf X$ — наибольшая из всех нижних границ. Характеристическое свойство:
        $$m_0 = \inf X \iff 1)\;\forall x \in X\colon x \ge m_0; \quad 2)\;\forall \varepsilon \gt 0\;\exists x_\varepsilon \in X\colon x_\varepsilon \lt m_0 + \varepsilon.$$
      </li>
    </ul>
    <em>Принцип полноты:</em> всякое непустое ограниченное сверху (снизу) множество в $\mathbb{R}$ имеет $\sup$ ($\inf$).
  </li>
  <li><strong>Теоремы о пределе монотонной последовательности (теоремы Вейерштрасса):</strong>
    <ol>
      <li>Всякая <strong>неубывающая</strong> (в частности, возрастающая) и <strong>ограниченная сверху</strong> последовательность $\{a_n\}$ сходится, причём $\lim\limits_{n \to \infty} a_n = \sup\{a_n\}$. Если она не ограничена сверху, то $\lim\limits_{n \to \infty} a_n = +\infty$.</li>
      <li>Всякая <strong>невозрастающая</strong> (в частности, убывающая) и <strong>ограниченная снизу</strong> последовательность $\{a_n\}$ сходится, причём $\lim\limits_{n \to \infty} a_n = \inf\{a_n\}$. Если она не ограничена снизу, то $\lim\limits_{n \to \infty} a_n = -\infty$.</li>
    </ol>
    <em>Кратко:</em> всякая монотонная ограниченная последовательность сходится.
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство (для неубывающей ограниченной сверху последовательности)</summary>
  <p>Пусть $\{a_n\}$ не убывает и ограничена сверху. Тогда множество $X = \{a_1, a_2, \dots\}$ имеет точную верхнюю грань $M_0 = \sup X$. Зафиксируем произвольное $\varepsilon \gt 0$.</p>
  <p>По второму свойству $\sup$ найдётся элемент $a_N \in X$ такой, что $a_N \gt M_0 - \varepsilon$. Так как последовательность не убывает, для всех $n \gt N$ имеем $a_n \ge a_N$, а по первому свойству $\sup$ всегда $a_n \le M_0$. Получаем:</p>
  $$M_0 - \varepsilon \lt a_N \le a_n \le M_0 \lt M_0 + \varepsilon \implies |a_n - M_0| \lt \varepsilon \quad (\forall n \gt N).$$
  <p>Следовательно, $\lim\limits_{n \to \infty} a_n = M_0 = \sup\{a_n\}$. Для невозрастающей ограниченной снизу доказательство аналогично через $\inf$.</p>
</details>
<details class="note-details">
  <summary>Пример</summary>
  <p>Последовательность $a_n = 1 - \dfrac{1}{n}$ возрастает ($a_{n+1} - a_n = \dfrac{1}{n(n+1)} \gt 0$) и ограничена сверху ($a_n \lt 1$). По теореме она сходится, причём $\lim\limits_{n \to \infty} a_n = \sup\{a_n\} = 1$.</p>
</details>
`,

  14: String.raw`
<ul>
  <li><strong>Рассматриваемая последовательность:</strong>
    $$a_n = \left(1 + \frac{1}{n}\right)^n, \qquad n \in \mathbb{N}.$$
  </li>
  <li><strong>Основные свойства $\{a_n\}$:</strong>
    <ol>
      <li>Последовательность $\{a_n\}$ строго возрастает ($a_{n+1} \gt a_n$ для всех $n \in \mathbb{N}$);</li>
      <li>Последовательность $\{a_n\}$ ограничена: $2 \le a_n \lt 3$ для всех $n \in \mathbb{N}$.</li>
    </ol>
  </li>
  <li><strong>Определение числа $e$:</strong> по теореме о пределе монотонной ограниченной последовательности $\{a_n\}$ имеет конечный предел. Этот предел обозначают буквой $e$ (число Эйлера, основание натурального логарифма $\ln x = \log_e x$):
    $$\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2{,}718282 \qquad (2 \lt e \lt 3).$$
    Число $e$ иррациональное (и трансцендентное).
  </li>
  <li><strong>Обобщение (для вычисления пределов вида $[1^\infty]$):</strong> если последовательность $\{A_n\}$ бесконечно большая ($A_n \to \infty$, в том числе $A_n \to -\infty$), то
    $$\lim_{n \to \infty} \left(1 + \frac{1}{A_n}\right)^{A_n} = e.$$
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство ограниченности и возрастания (по биному Ньютона)</summary>
  <p>Разложим $a_n$ по формуле бинома Ньютона ($n \ge 2$):</p>
  $$a_n = \sum_{k=0}^{n} C_n^k \frac{1}{n^k} = 1 + 1 + \sum_{k=2}^{n} \frac{n(n-1)\cdots(n-k+1)}{k!\,n^k} = 2 + \sum_{k=2}^{n} \frac{1}{k!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{k-1}{n}\right).$$
  <p><strong>1. Возрастание:</strong> при переходе от $n$ к $n + 1$ каждый множитель вида $\left(1 - \dfrac{j}{n}\right)$ увеличивается (так как $\dfrac{j}{n+1} \lt \dfrac{j}{n}$), и в сумме добавляется ещё одно положительное слагаемое при $k = n + 1$. Значит, $a_{n+1} \gt a_n$.</p>
  <p><strong>2. Ограниченность сверху:</strong> каждая скобка меньше $1$, а при $k \ge 2$ верно $k! = 1\cdot 2\cdot 3\cdots k \ge 2^{k-1}$, откуда $\dfrac{1}{k!} \le \dfrac{1}{2^{k-1}}$. Суммируя геометрическую прогрессию (знаменатель $q = \frac{1}{2}$), получаем:</p>
  $$a_n \lt 2 + \sum_{k=2}^{n} \frac{1}{2^{k-1}} = 2 + \frac{\frac{1}{2}\left(1 - \frac{1}{2^{n-1}}\right)}{1 - \frac{1}{2}} = 2 + 1 - \frac{1}{2^{n-1}} \lt 3.$$
  <p>При $n = 1$ имеем $a_1 = 2 \lt 3$. Значит, $2 \le a_n \lt 3$ для всех $n \in \mathbb{N}$.</p>
</details>
<details class="note-details">
  <summary>Пример: раскрытие неопределённости $[1^\infty]$</summary>
  <p>Выделяем в скобке вид $1 + \dfrac{1}{A_n}$ и подгоняем показатель степени под $A_n$:</p>
  $$\lim_{n \to \infty} \left(\frac{n + 2}{n - 1}\right)^{2n} = \lim_{n \to \infty} \left(1 + \frac{3}{n - 1}\right)^{2n} = \lim_{n \to \infty} \left[\left(1 + \frac{1}{\frac{n - 1}{3}}\right)^{\frac{n - 1}{3}}\right]^{\frac{6n}{n - 1}} = e^{\lim\limits_{n \to \infty} \frac{6n}{n - 1}} = e^6.$$
</details>
`,

  15: String.raw`
<ul>
  <li><strong>Проколотая $\delta$-окрестность точки $x_0$:</strong> множество $\mathring{U}_\delta(x_0) = (x_0 - \delta;\, x_0) \cup (x_0;\, x_0 + \delta) = \{x \in \mathbb{R} \mid 0 \lt |x - x_0| \lt \delta\}$. Предполагается, что функция $f(x)$ определена в некоторой $\mathring{U}(x_0)$ (в самой точке $x_0$ она может быть не определена).</li>
  <li><strong>Определение предела по Коши (на языке $\varepsilon$–$\delta$):</strong> число $b \in \mathbb{R}$ называется <em>пределом функции $f(x)$ при $x \to x_0$</em> ($\lim\limits_{x \to x_0} f(x) = b$), если
    $$\forall \varepsilon \gt 0 \;\; \exists \delta = \delta(\varepsilon) \gt 0 \;\; \forall x \in D(f)\colon \;\; 0 \lt |x - x_0| \lt \delta \implies |f(x) - b| \lt \varepsilon.$$
    <em>На языке окрестностей:</em> $\forall U_\varepsilon(b)\; \exists \mathring{U}_\delta(x_0)\; \forall x \in \mathring{U}_\delta(x_0) \cap D(f)\colon f(x) \in U_\varepsilon(b)$.
  </li>
  <li><strong>Определение предела по Гейне (на языке последовательностей):</strong> число $b$ называется пределом $f(x)$ при $x \to x_0$, если для любой последовательности $\{x_n\} \subset D(f)$ такой, что $x_n \neq x_0$ и $\lim\limits_{n \to \infty} x_n = x_0$, соответствующая последовательность значений функции сходится к $b$: $\lim\limits_{n \to \infty} f(x_n) = b$.
    <em>(Определения по Коши и по Гейне эквивалентны.)</em>
  </li>
  <li><strong>Отрицание предела (удобно по Гейне):</strong> число $b$ не является пределом, если $\exists \{x_n\}$ ($x_n \neq x_0$, $x_n \to x_0$), для которой $\lim\limits_{n \to \infty} f(x_n) \neq b$ или не существует. Если для двух последовательностей $x_n' \to x_0$ и $x_n'' \to x_0$ пределы $\lim f(x_n')$ и $\lim f(x_n'')$ различны, то $\lim\limits_{x \to x_0} f(x)$ не существует.</li>
  <li><strong>Односторонние пределы:</strong>
    <ul>
      <li><em>Предел слева</em> ($\lim\limits_{x \to x_0 - 0} f(x) = f(x_0 - 0) = b_1$):
        $$\forall \varepsilon \gt 0 \;\; \exists \delta \gt 0 \;\; \forall x \in D(f)\colon \;\; x_0 - \delta \lt x \lt x_0 \implies |f(x) - b_1| \lt \varepsilon.$$
      </li>
      <li><em>Предел справа</em> ($\lim\limits_{x \to x_0 + 0} f(x) = f(x_0 + 0) = b_2$):
        $$\forall \varepsilon \gt 0 \;\; \exists \delta \gt 0 \;\; \forall x \in D(f)\colon \;\; x_0 \lt x \lt x_0 + \delta \implies |f(x) - b_2| \lt \varepsilon.$$
      </li>
    </ul>
    <strong>Критерий существования предела:</strong> конечный предел $\lim\limits_{x \to x_0} f(x) = b$ существует тогда и только тогда, когда существуют оба односторонних предела и они равны: $f(x_0 - 0) = f(x_0 + 0) = b$.
  </li>
  <li><strong>Предел функции на бесконечности:</strong> $\lim\limits_{x \to \infty} f(x) = b$, если
    $$\forall \varepsilon \gt 0 \;\; \exists M = M(\varepsilon) \gt 0 \;\; \forall x \in D(f)\colon \;\; |x| \gt M \implies |f(x) - b| \lt \varepsilon.$$
    Для $x \to +\infty$ условие $|x| \gt M$ заменяется на $x \gt M$, для $x \to -\infty$ — на $x \lt -M$.
  </li>
</ul>
<details class="note-details">
  <summary>Примеры из конспекта: Коши и Гейне</summary>
  <ol>
    <li><strong>По Коши:</strong> доказать $\lim\limits_{x \to -1} (2x - 1) = -3$. Зафиксируем $\varepsilon \gt 0$:
      $$|(2x - 1) - (-3)| = |2x + 2| = 2|x + 1| \lt \varepsilon \iff |x - (-1)| \lt \frac{\varepsilon}{2}.$$
      Берём $\delta = \dfrac{\varepsilon}{2} \gt 0$: для всех $0 \lt |x - (-1)| \lt \delta$ выполняется $|(2x - 1) - (-3)| \lt \varepsilon$, что и требовалось.
    </li>
    <li><strong>По Гейне (и односторонним пределам):</strong> доказать, что $\lim\limits_{x \to 0} \operatorname{sign} x$ не существует. Возьмём $x_n' = \dfrac{1}{n} \to 0$: $f(x_n') = 1 \to 1$ (это же предел справа $f(0 + 0) = 1$). Возьмём $x_n'' = -\dfrac{1}{n} \to 0$: $f(x_n'') = -1 \to -1$ (предел слева $f(0 - 0) = -1$). Так как $1 \neq -1$, предела в точке $x_0 = 0$ не существует.</li>
  </ol>
</details>
`,

  16: String.raw`
<ul>
  <li>Пусть функция $f(x)$ имеет в точке $x_0$ конечный предел $\lim\limits_{x \to x_0} f(x) = b \in \mathbb{R}$. Тогда выполнены свойства:
    <ol>
      <li><strong>Единственность предела:</strong> если предел функции в точке $x_0$ существует, то он единственен.</li>
      <li><strong>Локальная ограниченность:</strong> функция $f(x)$ ограничена в некоторой проколотой окрестности точки $x_0$, то есть
        $$\exists \delta \gt 0 \;\; \exists C \gt 0 \;\; \forall x \in \mathring{U}_\delta(x_0) \cap D(f)\colon \;\; |f(x)| \le C.$$
      </li>
      <li><strong>Сохранение знака (локальная отделимость от нуля):</strong> если $b \neq 0$, то существует $\mathring{U}_\delta(x_0)$, в которой $f(x)$ сохраняет знак числа $b$ (более точно: $|f(x)| \gt \dfrac{|b|}{2}$ при всех $x \in \mathring{U}_\delta(x_0) \cap D(f)$). В частности, если $b \gt 0$, то $f(x) \gt 0$ в $\mathring{U}_\delta(x_0)$; если $b \lt 0$, то $f(x) \lt 0$.</li>
      <li><strong>Предел постоянной:</strong> если $f(x) = c = \text{const}$ в $\mathring{U}(x_0)$, то $\lim\limits_{x \to x_0} c = c$.</li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательства свойств 1, 2 и 3</summary>
  <p><strong>1. Единственность.</strong> Допустим, $\lim\limits_{x \to x_0} f(x) = b$ и $\lim\limits_{x \to x_0} f(x) = c$, причём $b \neq c$. Выберем $\varepsilon = \dfrac{|b - c|}{2} \gt 0$ — тогда окрестности $U_\varepsilon(b)$ и $U_\varepsilon(c)$ не пересекаются: $U_\varepsilon(b) \cap U_\varepsilon(c) = \varnothing$. По определению предела найдутся $\delta_1, \delta_2 \gt 0$ такие, что $f(x) \in U_\varepsilon(b)$ при $x \in \mathring{U}_{\delta_1}(x_0)$ и $f(x) \in U_\varepsilon(c)$ при $x \in \mathring{U}_{\delta_2}(x_0)$. Положим $\delta = \min\{\delta_1, \delta_2\}$: для $x \in \mathring{U}_\delta(x_0)$ значение $f(x)$ должно лежать одновременно в $U_\varepsilon(b)$ и $U_\varepsilon(c)$ — противоречие. Значит, $b = c$.</p>
  <p><strong>2. Локальная ограниченность.</strong> В определении предела положим $\varepsilon = 1$. Тогда $\exists \delta \gt 0$ такое, что $\forall x \in \mathring{U}_\delta(x_0) \cap D(f)\colon |f(x) - b| \lt 1$. По неравенству треугольника:</p>
  $$|f(x)| = |(f(x) - b) + b| \le |f(x) - b| + |b| \lt 1 + |b| = C.$$
  <p><strong>3. Сохранение знака.</strong> Так как $b \neq 0$, возьмём $\varepsilon = \dfrac{|b|}{2} \gt 0$. Найдётся $\delta \gt 0$ такое, что $\forall x \in \mathring{U}_\delta(x_0) \cap D(f)$ выполняется $|f(x) - b| \lt \dfrac{|b|}{2}$, то есть $b - \dfrac{|b|}{2} \lt f(x) \lt b + \dfrac{|b|}{2}$. Если $b \gt 0$, то $f(x) \gt \dfrac{b}{2} \gt 0$; если $b \lt 0$, то $f(x) \lt \dfrac{b}{2} \lt 0$ (в обоих случаях $|f(x)| \gt \dfrac{|b|}{2}$).</p>
</details>
`
});
Object.assign(window.NOTES_CONTENT, {
  17: String.raw`
<ul>
  <li><strong>Теорема (об арифметических операциях).</strong> Пусть функции $f(x)$ и $g(x)$ определены в некоторой проколотой окрестности $\mathring{U}(x_0)$ и имеют конечные пределы: $\lim\limits_{x \to x_0} f(x) = b$ и $\lim\limits_{x \to x_0} g(x) = c$ ($b, c \in \mathbb{R}$). Тогда в точке $x_0$ существуют пределы их суммы, разности, произведения и частного (при $c \neq 0$), причём:
    <ol>
      <li>$\lim\limits_{x \to x_0} \big(f(x) \pm g(x)\big) = \lim\limits_{x \to x_0} f(x) \pm \lim\limits_{x \to x_0} g(x) = b \pm c$;</li>
      <li>$\lim\limits_{x \to x_0} \big(f(x) \cdot g(x)\big) = \lim\limits_{x \to x_0} f(x) \cdot \lim\limits_{x \to x_0} g(x) = b \cdot c$ (в частности, постоянный множитель $k$ можно выносить за знак предела: $\lim\limits_{x \to x_0} (k \cdot f(x)) = k \cdot b$);</li>
      <li>$\lim\limits_{x \to x_0} \dfrac{f(x)}{g(x)} = \dfrac{\lim\limits_{x \to x_0} f(x)}{\lim\limits_{x \to x_0} g(x)} = \dfrac{b}{c}$, если $c \neq 0$ (по свойству сохранения знака $g(x) \neq 0$ в некоторой $\mathring{U}(x_0)$).</li>
    </ol>
  </li>
  <li><strong>Замечание:</strong> все три формулы верны также для односторонних пределов ($x \to x_0 \pm 0$) и пределов на бесконечности ($x \to \infty$, $x \to \pm\infty$).</li>
</ul>
<details class="note-details">
  <summary>Доказательство (по определению Гейне)</summary>
  <p>Возьмём произвольную последовательность $\{x_n\} \subset \mathring{U}(x_0)$ такую, что $x_n \neq x_0$ и $\lim\limits_{n \to \infty} x_n = x_0$. По определению предела функции по Гейне имеем $\lim\limits_{n \to \infty} f(x_n) = b$ и $\lim\limits_{n \to \infty} g(x_n) = c$.</p>
  <p>Применяя теорему об арифметических операциях над сходящимися последовательностями (вопрос № 11), получаем:</p>
  <ul>
    <li>$\lim\limits_{n \to \infty} \big(f(x_n) \pm g(x_n)\big) = b \pm c$;</li>
    <li>$\lim\limits_{n \to \infty} \big(f(x_n) \cdot g(x_n)\big) = b \cdot c$;</li>
    <li>$\lim\limits_{n \to \infty} \dfrac{f(x_n)}{g(x_n)} = \dfrac{b}{c}$ (при $c \neq 0$, так как начиная с некоторого номера $g(x_n) \neq 0$).</li>
  </ul>
  <p>Поскольку последовательность $\{x_n\}$ выбиралась произвольно, по определению Гейне те же значения являются пределами соответствующих функций при $x \to x_0$.</p>
</details>
<details class="note-details">
  <summary>Примеры: раскрытие неопределённости $[0/0]$ разложением на множители</summary>
  <ol>
    <li><strong>Конечный предел:</strong>
      $$\lim_{x \to 2} \frac{x^2 - 4}{x^2 - 5x + 6} = \left[\frac{0}{0}\right] = \lim_{x \to 2} \frac{(x - 2)(x + 2)}{(x - 2)(x - 3)} = \lim_{x \to 2} \frac{x + 2}{x - 3} = \frac{4}{-1} = -4.$$
    </li>
    <li><strong>Пример из конспекта (исправленный):</strong> разложим многочлены по схеме Горнера при корне $x = 2$: $x^3 - 3x^2 + 4 = (x - 2)^2(x + 1)$ и $x^3 - 6x^2 + 12x - 8 = (x - 2)^3$. Тогда:
      $$\lim_{x \to 2} \frac{x^3 - 3x^2 + 4}{x^3 - 6x^2 + 12x - 8} = \left[\frac{0}{0}\right] = \lim_{x \to 2} \frac{(x - 2)^2(x + 1)}{(x - 2)^3} = \lim_{x \to 2} \frac{x + 1}{x - 2} = \left[\frac{3}{0}\right] = \infty.$$
    </li>
  </ol>
</details>
`,

  18: String.raw`
<ul>
  <li><strong>Определение:</strong> функция $\alpha(x)$ называется <em>бесконечно малой</em> (б.м.ф.) при $x \to x_0$, если её предел в этой точке равен нулю ($\lim\limits_{x \to x_0} \alpha(x) = 0$):
    $$\forall \varepsilon \gt 0 \;\; \exists \delta = \delta(\varepsilon) \gt 0 \;\; \forall x \in D(\alpha)\colon \;\; 0 \lt |x - x_0| \lt \delta \implies |\alpha(x)| \lt \varepsilon.$$
    Аналогично при $x \to \infty$: $\lim\limits_{x \to \infty} \alpha(x) = 0 \iff \forall \varepsilon \gt 0 \; \exists M \gt 0 \; \forall x \in D(\alpha)\colon |x| \gt M \implies |\alpha(x)| \lt \varepsilon$.
  </li>
  <li><strong>Лемма (связь предела с б.м.ф.):</strong> число $b$ является пределом функции $f(x)$ при $x \to x_0$ тогда и только тогда, когда в некоторой $\mathring{U}(x_0)$ её можно представить в виде
    $$\lim_{x \to x_0} f(x) = b \iff f(x) = b + \alpha(x), \qquad \text{где } \alpha(x) \text{ — б.м.ф. при } x \to x_0.$$
  </li>
  <li><strong>Свойства бесконечно малых функций</strong> (при одном и том же стремлении $x \to x_0$ или $x \to \infty$):
    <ol>
      <li><strong>Сумма и разность:</strong> алгебраическая сумма двух (и любого конечного числа) б.м.ф. есть б.м.ф.</li>
      <li><strong>Произведение на ограниченную:</strong> произведение б.м.ф. на функцию, ограниченную в некоторой $\mathring{U}(x_0)$ (локально ограниченную), есть б.м.ф.</li>
      <li><em>Следствия из свойства 2:</em> произведение б.м.ф. на постоянную $c$ есть б.м.ф.; произведение двух (и любого конечного числа) б.м.ф. есть б.м.ф. (так как всякая б.м.ф. имеет конечный предел $0$, а значит локально ограничена).</li>
    </ol>
  </li>
  <li><strong>Замечание о частном:</strong> отношение двух б.м.ф. $\dfrac{\alpha(x)}{\beta(x)}$ представляет собой неопределённость вида $\left[\dfrac{0}{0}\right]$ и может иметь любой предел или не иметь его вовсе.</li>
</ul>
<details class="note-details">
  <summary>Доказательства свойств 1 и 2</summary>
  <p><strong>1. Сумма/разность.</strong> Пусть $\alpha(x)$ и $\beta(x)$ — б.м.ф. при $x \to x_0$. Зафиксируем $\varepsilon \gt 0$. Найдётся $\delta_1 \gt 0$ такое, что $|\alpha(x)| \lt \dfrac{\varepsilon}{2}$ при $0 \lt |x - x_0| \lt \delta_1$, и $\delta_2 \gt 0$ такое, что $|\beta(x)| \lt \dfrac{\varepsilon}{2}$ при $0 \lt |x - x_0| \lt \delta_2$. Положим $\delta = \min\{\delta_1, \delta_2\}$. Тогда для всех $0 \lt |x - x_0| \lt \delta$:</p>
  $$|\alpha(x) \pm \beta(x)| \le |\alpha(x)| + |\beta(x)| \lt \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
  <p><strong>2. Произведение на ограниченную.</strong> Пусть $\alpha(x)$ — б.м.ф. при $x \to x_0$, а $g(x)$ ограничена в некоторой $\mathring{U}_{\delta_1}(x_0)$: $|g(x)| \le C$ ($C \gt 0$). Для любого $\varepsilon \gt 0$ возьмём $\varepsilon_1 = \dfrac{\varepsilon}{C} \gt 0$: найдётся $\delta_2 \gt 0$ такое, что $|\alpha(x)| \lt \dfrac{\varepsilon}{C}$ при $0 \lt |x - x_0| \lt \delta_2$. При $\delta = \min\{\delta_1, \delta_2\}$ для всех $0 \lt |x - x_0| \lt \delta$ получаем:</p>
  $$|\alpha(x) \cdot g(x)| = |\alpha(x)|\cdot|g(x)| \lt \frac{\varepsilon}{C}\cdot C = \varepsilon.$$
</details>
<details class="note-details">
  <summary>Пример применения свойства 2</summary>
  <p>Найти $\lim\limits_{x \to 0} x \sin\dfrac{1}{x}$. Функция $\alpha(x) = x$ — б.м.ф. при $x \to 0$, а функция $g(x) = \sin\dfrac{1}{x}$ ограничена ($\left|\sin\dfrac{1}{x}\right| \le 1$ при всех $x \neq 0$). По свойству произведения б.м.ф. на ограниченную функцию получаем $\lim\limits_{x \to 0} x \sin\dfrac{1}{x} = 0$.</p>
</details>
`,

  19: String.raw`
<ul>
  <li><strong>Бесконечно большая функция (б.б.ф.) при $x \to x_0$:</strong> функция $f(x)$ называется б.б.ф. при $x \to x_0$ ($\lim\limits_{x \to x_0} f(x) = \infty$), если
    $$\forall E \gt 0 \;\; \exists \delta = \delta(E) \gt 0 \;\; \forall x \in D(f)\colon \;\; 0 \lt |x - x_0| \lt \delta \implies |f(x)| \gt E.$$
    Частные случаи с определённым знаком:
    <ul>
      <li>$\lim\limits_{x \to x_0} f(x) = +\infty \iff \forall E \gt 0 \; \exists \delta \gt 0 \; \forall x \in \mathring{U}_\delta(x_0) \cap D(f)\colon f(x) \gt E$;</li>
      <li>$\lim\limits_{x \to x_0} f(x) = -\infty \iff \forall E \gt 0 \; \exists \delta \gt 0 \; \forall x \in \mathring{U}_\delta(x_0) \cap D(f)\colon f(x) \lt -E$.</li>
    </ul>
  </li>
  <li><strong>Б.б.ф. при $x \to \infty$:</strong> $\lim\limits_{x \to \infty} f(x) = \infty$, если
    $$\forall E \gt 0 \;\; \exists M = M(E) \gt 0 \;\; \forall x \in D(f)\colon \;\; |x| \gt M \implies |f(x)| \gt E.$$
    (Для $x \to +\infty$ условие $|x| \gt M$ заменяется на $x \gt M$, для $x \to -\infty$ — на $x \lt -M$.)
  </li>
  <li><strong>Теорема (связь б.б.ф. и б.м.ф.):</strong>
    <ol>
      <li>Если $f(x)$ — б.б.ф. при $x \to x_0$ (или $x \to \infty$), то функция $\alpha(x) = \dfrac{1}{f(x)}$ является б.м.ф. при $x \to x_0$ (или $x \to \infty$).</li>
      <li>Если $\alpha(x)$ — б.м.ф. при $x \to x_0$ (или $x \to \infty$) и $\alpha(x) \neq 0$ в некоторой $\mathring{U}(x_0)$ (или при $|x| \gt M_0$), то функция $f(x) = \dfrac{1}{\alpha(x)}$ является б.б.ф. при $x \to x_0$ (или $x \to \infty$).</li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство теоремы о связи б.б.ф. и б.м.ф. (для $x \to x_0$)</summary>
  <p><strong>1. Из б.б.ф. в б.м.ф.:</strong> пусть $\lim\limits_{x \to x_0} f(x) = \infty$. Зафиксируем любое $\varepsilon \gt 0$ и положим $E = \dfrac{1}{\varepsilon} \gt 0$. По определению б.б.ф. $\exists \delta \gt 0$ такое, что $\forall x \in \mathring{U}_\delta(x_0) \cap D(f)$ выполняется $|f(x)| \gt E = \dfrac{1}{\varepsilon}$ (в частности, $f(x) \neq 0$). Отсюда $\left|\dfrac{1}{f(x)}\right| \lt \varepsilon$, значит $\lim\limits_{x \to x_0} \dfrac{1}{f(x)} = 0$.</p>
  <p><strong>2. Из б.м.ф. в б.б.ф.:</strong> пусть $\lim\limits_{x \to x_0} \alpha(x) = 0$ и $\alpha(x) \neq 0$ в $\mathring{U}_{\delta_0}(x_0)$. Зафиксируем любое $E \gt 0$ и положим $\varepsilon = \dfrac{1}{E} \gt 0$. По определению б.м.ф. $\exists \delta_1 \gt 0$ такое, что $|\alpha(x)| \lt \dfrac{1}{E}$ в $\mathring{U}_{\delta_1}(x_0)$. Положим $\delta = \min\{\delta_0, \delta_1\}$: тогда в $\mathring{U}_\delta(x_0)$ имеем $0 \lt |\alpha(x)| \lt \dfrac{1}{E}$, откуда $\left|\dfrac{1}{\alpha(x)}\right| \gt E$. Значит, $\lim\limits_{x \to x_0} \dfrac{1}{\alpha(x)} = \infty$.</p>
</details>
<details class="note-details">
  <summary>Пример из конспекта: $y = \dfrac{1}{x}$ при $x \to 0$</summary>
  <p>Зафиксируем произвольное $E \gt 0$. Неравенство $\left|\dfrac{1}{x}\right| \gt E$ при $x \neq 0$ равносильно $0 \lt |x| \lt \dfrac{1}{E}$. Взяв $\delta = \dfrac{1}{E} \gt 0$, получаем, что для всех $0 \lt |x - 0| \lt \delta$ выполнено $\left|\dfrac{1}{x}\right| \gt E$. Значит, $\lim\limits_{x \to 0} \dfrac{1}{x} = \infty$ (при этом односторонние пределы: $\lim\limits_{x \to 0 + 0} \dfrac{1}{x} = +\infty$ и $\lim\limits_{x \to 0 - 0} \dfrac{1}{x} = -\infty$).</p>
</details>
`,

  20: String.raw`
<ul>
  <li><strong>Теорема 1 (предельный переход в неравенстве для последовательностей):</strong> если последовательности $\{x_n\}$ и $\{y_n\}$ сходятся ($\lim\limits_{n \to \infty} x_n = a$, $\lim\limits_{n \to \infty} y_n = b$) и, начиная с некоторого номера $N_0$, выполняется $x_n \le y_n$ ($\forall n \gt N_0$), то $a \le b$.</li>
  <li><strong>Теорема 2 (предельный переход в неравенстве для функций):</strong> если существуют конечные пределы $\lim\limits_{x \to x_0} f(x) = b$, $\lim\limits_{x \to x_0} g(x) = c$ и в некоторой проколотой окрестности $\mathring{U}(x_0)$ выполняется $f(x) \le g(x)$, то $b \le c$.</li>
  <li><strong>Важное замечание:</strong> из строгого неравенства $x_n \lt y_n$ (или $f(x) \lt g(x)$) в пределе всё равно следует <em>нестрогое</em> неравенство $a \le b$ (или $b \le c$). Например, $0 \lt \dfrac{1}{n}$ для всех $n \in \mathbb{N}$, но $\lim\limits_{n \to \infty} 0 = \lim\limits_{n \to \infty} \dfrac{1}{n} = 0$.</li>
  <li><strong>Теорема 3 (о сжатой переменной для последовательностей):</strong> если, начиная с некоторого номера $N_0$, выполняется двойное неравенство $x_n \le y_n \le z_n$, причём крайние последовательности имеют один и тот же предел $\lim\limits_{n \to \infty} x_n = \lim\limits_{n \to \infty} z_n = a$, то средняя последовательность тоже сходится к этому пределу: $\lim\limits_{n \to \infty} y_n = a$.</li>
  <li><strong>Теорема 4 (о сжатой переменной для функций):</strong> если в некоторой $\mathring{U}(x_0)$ выполняется $f(x) \le g(x) \le h(x)$, причём $\lim\limits_{x \to x_0} f(x) = \lim\limits_{x \to x_0} h(x) = b$, то $\lim\limits_{x \to x_0} g(x) = b$. <em>(Верно также при $x \to \infty$.)</em></li>
</ul>
<details class="note-details">
  <summary>Доказательства теорем 1 и 3 (для функций доказываются аналогично)</summary>
  <p><strong>Теорема 1 (от противного).</strong> Предположим, что $a \gt b$, тогда $\varepsilon = \dfrac{a - b}{2} \gt 0$. По определению предела:</p>
  <ol>
    <li>$\exists N_1 \in \mathbb{N}$: $\forall n \gt N_1 \implies |x_n - a| \lt \dfrac{a - b}{2} \implies x_n \gt a - \dfrac{a - b}{2} = \dfrac{a + b}{2}$;</li>
    <li>$\exists N_2 \in \mathbb{N}$: $\forall n \gt N_2 \implies |y_n - b| \lt \dfrac{a - b}{2} \implies y_n \lt b + \dfrac{a - b}{2} = \dfrac{a + b}{2}$.</li>
  </ol>
  <p>Возьмём $N = \max\{N_0, N_1, N_2\}$. Тогда для всех $n \gt N$ одновременно $y_n \lt \dfrac{a + b}{2} \lt x_n$, то есть $x_n \gt y_n$ — противоречие с условием $x_n \le y_n$. Значит, $a \le b$.</p>
  <p><strong>Теорема 3 (о сжатой переменной).</strong> Зафиксируем произвольное $\varepsilon \gt 0$. По определению предела $\exists N_1$: $\forall n \gt N_1 \implies x_n \gt a - \varepsilon$, и $\exists N_2$: $\forall n \gt N_2 \implies z_n \lt a + \varepsilon$. Положим $N = \max\{N_0, N_1, N_2\}$. Тогда для всех $n \gt N$:</p>
  $$a - \varepsilon \lt x_n \le y_n \le z_n \lt a + \varepsilon \implies |y_n - a| \lt \varepsilon.$$
  <p>Следовательно, $\lim\limits_{n \to \infty} y_n = a$. Теоремы 2 и 4 доказываются так же (через $\varepsilon$–$\delta$ либо переходом к последовательностям по Гейне).</p>
</details>
<details class="note-details">
  <summary>Пример применения теоремы о сжатой переменной</summary>
  <p>Найти $\lim\limits_{n \to \infty} \dfrac{\sin n}{n}$. Так как $-1 \le \sin n \le 1$, делим на $n \gt 0$:</p>
  $$-\frac{1}{n} \le \frac{\sin n}{n} \le \frac{1}{n}.$$
  <p>Поскольку $\lim\limits_{n \to \infty} \left(-\dfrac{1}{n}\right) = \lim\limits_{n \to \infty} \dfrac{1}{n} = 0$, по теореме о сжатой переменной $\lim\limits_{n \to \infty} \dfrac{\sin n}{n} = 0$.</p>
</details>
`
});
Object.assign(window.NOTES_CONTENT, {
  21: String.raw`
<ul>
  <li><strong>Сложная функция (композиция):</strong> функция $y = f(u(x))$, где внутренняя функция $u = u(x)$ переводит $x$ в $u$, а внешняя $y = f(u)$ переводит $u$ в $y$.</li>
  <li><strong>Теорема (о пределе сложной функции).</strong> Пусть выполнены три условия:
    <ol>
      <li>существует конечный предел внутренней функции $\lim\limits_{x \to x_0} u(x) = u_0$;</li>
      <li>в некоторой проколотой окрестности $\mathring{U}(x_0)$ выполняется $u(x) \neq u_0$;</li>
      <li>существует конечный предел внешней функции $\lim\limits_{u \to u_0} f(u) = b$.</li>
    </ol>
    Тогда существует предел сложной функции $f(u(x))$ при $x \to x_0$, и он равен $b$:
    $$\lim_{x \to x_0} f\big(u(x)\big) = \lim_{u \to u_0} f(u) = b.$$
  </li>
  <li><strong>Замечания:</strong>
    <ul>
      <li>условие $u(x) \neq u_0$ можно отбросить, если внешняя функция определена в точке $u_0$ и $\lim\limits_{u \to u_0} f(u) = f(u_0)$ (т. е. $f$ непрерывна в $u_0$);</li>
      <li>теорема остаётся верной, если $x_0$ или $u_0$ заменить на $\infty$ ($\pm\infty$), а также для односторонних пределов;</li>
      <li>на практике теорема обосновывает <strong>замену переменной под знаком предела</strong>.</li>
    </ul>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство (по Коши)</summary>
  <p>Зафиксируем произвольное $\varepsilon \gt 0$. Так как $\lim\limits_{u \to u_0} f(u) = b$, существует $\sigma \gt 0$ такое, что при всех $u$ из $0 \lt |u - u_0| \lt \sigma$ выполняется $|f(u) - b| \lt \varepsilon$.</p>
  <p>Так как $\lim\limits_{x \to x_0} u(x) = u_0$, для этого числа $\sigma \gt 0$ найдётся $\delta_1 \gt 0$ такое, что при $0 \lt |x - x_0| \lt \delta_1$ выполняется $|u(x) - u_0| \lt \sigma$. По условию также существует $\delta_2 \gt 0$, при котором $u(x) \neq u_0$ для всех $0 \lt |x - x_0| \lt \delta_2$.</p>
  <p>Положим $\delta = \min\{\delta_1, \delta_2\} \gt 0$. Тогда для всех $0 \lt |x - x_0| \lt \delta$ одновременно имеем $0 \lt |u(x) - u_0| \lt \sigma$, откуда $|f(u(x)) - b| \lt \varepsilon$. Значит, $\lim\limits_{x \to x_0} f(u(x)) = b$.</p>
</details>
<details class="note-details">
  <summary>Пример замены переменной</summary>
  <p>Вычислить $\lim\limits_{x \to 1} \dfrac{\sqrt{x} - 1}{x - 1}$. Сделаем замену $u(x) = \sqrt{x}$: при $x \to 1$ имеем $u \to 1$, причём $u(x) \neq 1$ при $x \neq 1$ и $x = u^2$. По теореме о пределе сложной функции:</p>
  $$\lim_{x \to 1} \frac{\sqrt{x} - 1}{x - 1} = \lim_{u \to 1} \frac{u - 1}{u^2 - 1} = \lim_{u \to 1} \frac{1}{u + 1} = \frac{1}{2}.$$
</details>
`,

  22: String.raw`
<ul>
  <li><strong>Теорема (первый замечательный предел):</strong> раскрывает неопределённость вида $\left[\dfrac{0}{0}\right]$ (аргумент $x$ — в радианах):
    $$\lim_{x \to 0} \frac{\sin x}{x} = 1.$$
  </li>
  <li><strong>Основные следствия:</strong>
    <ol>
      <li>$\lim\limits_{x \to 0} \dfrac{\operatorname{tg} x}{x} = 1$;</li>
      <li>$\lim\limits_{x \to 0} \dfrac{\arcsin x}{x} = 1$;</li>
      <li>$\lim\limits_{x \to 0} \dfrac{\operatorname{arctg} x}{x} = 1$;</li>
      <li>$\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x^2} = \dfrac{1}{2}$;</li>
      <li><strong>Обобщение для б.м.ф.:</strong> если $\alpha(x) \to 0$ при $x \to x_0$ (и $\alpha(x) \neq 0$ в $\mathring{U}(x_0)$), то
        $$\lim_{x \to x_0} \frac{\sin \alpha(x)}{\alpha(x)} = 1$$
        (аналогично для $\operatorname{tg}\alpha(x)$, $\arcsin\alpha(x)$, $\operatorname{arctg}\alpha(x)$ и $\dfrac{1 - \cos\alpha(x)}{\alpha^2(x)} \to \dfrac{1}{2}$).
      </li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство первого замечательного предела и следствий</summary>
  <p><strong>Основная формула.</strong> Рассмотрим окружность радиуса $R$ с центром $O$ и центральным углом $\angle AOB = x$, где $0 \lt x \lt \dfrac{\pi}{2}$. Проведём касательную в точке $A$ до пересечения с продолжением радиуса $OB$ в точке $C$ (тогда длина касательного отрезка $AC = R\operatorname{tg} x$). Сравним площади треугольника $OAB$, кругового сектора $OAB$ и прямоугольного треугольника $OAC$:</p>
  $$S_{\triangle OAB} \lt S_{\text{сект. } OAB} \lt S_{\triangle OAC} \implies \frac{1}{2}R^2\sin x \lt \frac{1}{2}R^2 x \lt \frac{1}{2}R^2\operatorname{tg} x.$$
  <p>Разделим неравенство на $\dfrac{1}{2}R^2\sin x \gt 0$ и перейдём к обратным величинам:</p>
  $$1 \lt \frac{x}{\sin x} \lt \frac{1}{\cos x} \implies \cos x \lt \frac{\sin x}{x} \lt 1.$$
  <p>Так как функции $\cos x$ и $\dfrac{\sin x}{x}$ чётные, это же неравенство выполняется и при $-\dfrac{\pi}{2} \lt x \lt 0$, то есть для всех $0 \lt |x| \lt \dfrac{\pi}{2}$. Поскольку $\lim\limits_{x \to 0} \cos x = 1$ и $\lim\limits_{x \to 0} 1 = 1$, по теореме о сжатой переменной $\lim\limits_{x \to 0} \dfrac{\sin x}{x} = 1$.</p>
  <p><strong>Следствия:</strong></p>
  <ul>
    <li>$\lim\limits_{x \to 0} \dfrac{\operatorname{tg} x}{x} = \lim\limits_{x \to 0} \dfrac{\sin x}{x}\cdot\dfrac{1}{\cos x} = 1 \cdot 1 = 1$.</li>
    <li>Для $\arcsin x$ делаем замену $t = \arcsin x$ ($t \to 0$ при $x \to 0$, $x = \sin t$): $\lim\limits_{x \to 0} \dfrac{\arcsin x}{x} = \lim\limits_{t \to 0} \dfrac{t}{\sin t} = 1$. Для $\operatorname{arctg} x$ аналогично через $t = \operatorname{arctg} x$.</li>
    <li>$\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x^2} = \lim\limits_{x \to 0} \dfrac{2\sin^2\frac{x}{2}}{x^2} = \lim\limits_{x \to 0} \dfrac{1}{2}\left(\dfrac{\sin\frac{x}{2}}{\frac{x}{2}}\right)^2 = \dfrac{1}{2}$.</li>
  </ul>
</details>
<details class="note-details">
  <summary>Пример из конспекта</summary>
  <p>Применяем формулу разности косинусов и понижения степени, затем сводим к первому замечательному пределу:</p>
  $$\lim_{x \to 0} \frac{\cos x - \cos 3x}{1 - \cos 8x} = \left[\frac{0}{0}\right] = \lim_{x \to 0} \frac{2\sin 2x \cdot \sin x}{2\sin^2 4x} = \lim_{x \to 0} \left(\frac{\sin 2x}{2x} \cdot \frac{\sin x}{x} \cdot \left(\frac{4x}{\sin 4x}\right)^2 \cdot \frac{2x^2}{16x^2}\right) = 1 \cdot 1 \cdot 1^2 \cdot \frac{1}{8} = \frac{1}{8}.$$
</details>
`,

  23: String.raw`
<ul>
  <li><strong>Теорема (второй замечательный предел):</strong> раскрывает неопределённость вида $[1^\infty]$:
    $$\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e.$$
  </li>
  <li><strong>Основные следствия:</strong>
    <ol>
      <li><strong>При $x \to 0$</strong> (замена $t = \dfrac{1}{x}$, тогда $t \to \infty$):
        $$\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e.$$
      </li>
      <li><strong>Обобщение для б.м.ф. и б.б.ф.:</strong> если $\alpha(x)$ — б.м.ф. при $x \to x_0$ ($\alpha(x) \neq 0$ в $\mathring{U}(x_0)$), а $A(x)$ — б.б.ф. при $x \to x_0$, то
        $$\lim_{x \to x_0} \big(1 + \alpha(x)\big)^{\frac{1}{\alpha(x)}} = e, \qquad \lim_{x \to x_0} \left(1 + \frac{1}{A(x)}\right)^{A(x)} = e.$$
      </li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство (случаи $x \to +\infty$ и $x \to -\infty$)</summary>
  <p><strong>1. Случай $x \to +\infty$ (по Гейне).</strong> Возьмём произвольную последовательность $x_n \to +\infty$ (начиная с некоторого номера $x_n \ge 1$). Обозначим целую часть $k_n = [x_n] \in \mathbb{N}$: тогда $k_n \le x_n \lt k_n + 1$ и $k_n \to +\infty$. Отсюда $\dfrac{1}{k_n + 1} \lt \dfrac{1}{x_n} \le \dfrac{1}{k_n}$, и так как основания больше $1$:</p>
  $$\left(1 + \frac{1}{k_n + 1}\right)^{k_n} \lt \left(1 + \frac{1}{x_n}\right)^{x_n} \lt \left(1 + \frac{1}{k_n}\right)^{k_n + 1}.$$
  <p>Найдём пределы крайних последовательностей, опираясь на определение числа $e$ (вопрос № 14):</p>
  <ul>
    <li>слева: $\left(1 + \dfrac{1}{k_n + 1}\right)^{k_n} = \left(1 + \dfrac{1}{k_n + 1}\right)^{k_n + 1} \cdot \left(1 + \dfrac{1}{k_n + 1}\right)^{-1} \xrightarrow[n \to \infty]{} e \cdot 1 = e$;</li>
    <li>справа: $\left(1 + \dfrac{1}{k_n}\right)^{k_n + 1} = \left(1 + \dfrac{1}{k_n}\right)^{k_n} \cdot \left(1 + \dfrac{1}{k_n}\right) \xrightarrow[n \to \infty]{} e \cdot 1 = e$.</li>
  </ul>
  <p>По теореме о сжатой переменной $\lim\limits_{n \to \infty} \left(1 + \dfrac{1}{x_n}\right)^{x_n} = e$, значит по Гейне $\lim\limits_{x \to +\infty} \left(1 + \dfrac{1}{x}\right)^x = e$.</p>
  <p><strong>2. Случай $x \to -\infty$.</strong> Сделаем замену $y = -x$: тогда $y \to +\infty$ (при $y \gt 1$) и $x = -y$:</p>
  $$\lim_{x \to -\infty} \left(1 + \frac{1}{x}\right)^x = \lim_{y \to +\infty} \left(1 - \frac{1}{y}\right)^{-y} = \lim_{y \to +\infty} \left(\frac{y}{y - 1}\right)^y = \lim_{y \to +\infty} \left(1 + \frac{1}{y - 1}\right)^{y - 1} \cdot \left(1 + \frac{1}{y - 1}\right) = e \cdot 1 = e.$$
  <p>Поскольку пределы при $x \to +\infty$ и $x \to -\infty$ существуют и равны $e$, получаем $\lim\limits_{x \to \infty} \left(1 + \dfrac{1}{x}\right)^x = e$.</p>
</details>
<details class="note-details">
  <summary>Пример применения</summary>
  <p>Раскрытие неопределённости $[1^\infty]$ при $x \to 0$:</p>
  $$\lim_{x \to 0} (1 + 3x)^{\frac{2}{x}} = \lim_{x \to 0} \left[(1 + 3x)^{\frac{1}{3x}}\right]^6 = e^6.$$
</details>
`
});
Object.assign(window.NOTES_CONTENT, {
  24: String.raw`
<ul>
  <li><strong>Определение 1 (через предел):</strong> функция $y = f(x)$ называется <em>непрерывной в точке $x_0$</em>, если выполнены три условия:
    <ol>
      <li>$f(x)$ определена в точке $x_0$ и некоторой её окрестности $U(x_0)$;</li>
      <li>существует конечный предел $\lim\limits_{x \to x_0} f(x)$;</li>
      <li>этот предел равен значению функции в точке $x_0$:
        $$\lim_{x \to x_0} f(x) = f(x_0).$$
      </li>
    </ol>
  </li>
  <li><strong>Определение 2 (по Коши, на языке $\varepsilon$–$\delta$):</strong> функция $f(x)$, определённая в $U(x_0)$, непрерывна в точке $x_0$, если
    $$\forall \varepsilon \gt 0 \;\; \exists \delta = \delta(\varepsilon) \gt 0 \;\; \forall x \in D(f)\colon \;\; |x - x_0| \lt \delta \implies |f(x) - f(x_0)| \lt \varepsilon.$$
  </li>
  <li><strong>Определение 3 (через приращения):</strong> пусть $\Delta x = x - x_0$ — <em>приращение аргумента</em>, а $\Delta f = \Delta y = f(x_0 + \Delta x) - f(x_0)$ — соответствующее <em>приращение функции</em>. Функция $f(x)$ непрерывна в точке $x_0$ тогда и только тогда, когда бесконечно малому приращению аргумента соответствует бесконечно малое приращение функции:
    $$\lim_{\Delta x \to 0} \Delta f = 0 \quad \Longleftrightarrow \quad \lim_{\Delta x \to 0} \big(f(x_0 + \Delta x) - f(x_0)\big) = 0.$$
    <em>(Все три определения равносильны.)</em>
  </li>
  <li><strong>Односторонняя непрерывность:</strong>
    <ul>
      <li><em>Непрерывность справа</em> в точке $x_0$: $f(x)$ определена в $[x_0;\, x_0 + \delta)$ и $\lim\limits_{x \to x_0 + 0} f(x) = f(x_0)$ (т. е. $f(x_0 + 0) = f(x_0)$).</li>
      <li><em>Непрерывность слева</em> в точке $x_0$: $f(x)$ определена в $(x_0 - \delta;\, x_0]$ и $\lim\limits_{x \to x_0 - 0} f(x) = f(x_0)$ (т. е. $f(x_0 - 0) = f(x_0)$).</li>
    </ul>
  </li>
  <li><strong>Теорема (критерий непрерывности):</strong> функция $f(x)$ непрерывна в точке $x_0$ тогда и только тогда, когда она непрерывна в этой точке одновременно справа и слева:
    $$f(x_0 - 0) = f(x_0 + 0) = f(x_0).$$
  </li>
  <li><strong>Непрерывность на промежутке:</strong> функция непрерывна на интервале $(a; b)$, если она непрерывна в каждой его точке; непрерывна на отрезке $[a; b]$, если она непрерывна на $(a; b)$, непрерывна справа в точке $a$ и непрерывна слева в точке $b$.</li>
</ul>
<details class="note-details">
  <summary>Пример из конспекта: доказать по Коши непрерывность $f(x) = 3x^2 - 2$ в $x_0 = -1$</summary>
  <p>Вычислим $f(-1) = 3(-1)^2 - 2 = 1$. Зафиксируем произвольное $\varepsilon \gt 0$ и оценим разность:</p>
  $$|f(x) - f(-1)| = |(3x^2 - 2) - 1| = |3x^2 - 3| = 3|x - 1|\cdot|x + 1|.$$
  <p>Обозначим $t = |x + 1| = |x - (-1)| \ge 0$. Тогда $|x - 1| = |(x + 1) - 2| \le |x + 1| + 2 = t + 2$, откуда $|f(x) - f(-1)| \le 3t(t + 2)$.</p>
  <p>Потребуем $3t^2 + 6t \lt \varepsilon \iff 3t^2 + 6t - \varepsilon \lt 0$. Корни квадратного уравнения: $t_{1,2} = -1 \pm \sqrt{1 + \dfrac{\varepsilon}{3}}$. Так как ветви параболы направлены вверх и $t \ge 0$, неравенство выполняется при $0 \le t \lt -1 + \sqrt{1 + \dfrac{\varepsilon}{3}}$.</p>
  <p>Выбираем $\delta = -1 + \sqrt{1 + \dfrac{\varepsilon}{3}} \gt 0$. Тогда $\forall x\colon |x - (-1)| \lt \delta \implies |f(x) - f(-1)| \lt \varepsilon$. Следовательно, функция непрерывна в точке $x_0 = -1$.</p>
</details>
`,

  25: String.raw`
<ul>
  <li><strong>Определение:</strong> точка $x_0$ называется <em>точкой разрыва</em> функции $f(x)$, если функция определена в некоторой проколотой окрестности $\mathring{U}(x_0)$, но не является непрерывной в $x_0$ (нарушено хотя бы одно из трёх условий непрерывности).</li>
  <li><strong>Классификация точек разрыва:</strong>
    <ol>
      <li><strong>Точка разрыва I рода</strong> — существуют оба <em>конечных</em> односторонних предела $f(x_0 - 0)$ и $f(x_0 + 0)$:
        <ul>
          <li><em>Устранимый разрыв:</em> односторонние пределы равны, т. е. существует конечный $\lim\limits_{x \to x_0} f(x) = A \in \mathbb{R}$, но либо $f(x_0)$ не определена, либо $f(x_0) \neq A$. Разрыв можно «устранить», доопределив (или переопределив) функцию в точке: $f(x_0) = A$.</li>
          <li><em>Точка конечного скачка:</em> конечные односторонние пределы существуют, но не равны: $f(x_0 - 0) \neq f(x_0 + 0)$. Величина скачка функции в точке $x_0$ равна $|f(x_0 + 0) - f(x_0 - 0)|$.</li>
        </ul>
      </li>
      <li><strong>Точка разрыва II рода</strong> — хотя бы один из односторонних пределов не существует или равен бесконечности:
        <ul>
          <li><em>Точка бесконечного скачка:</em> хотя бы один из односторонних пределов равен $\infty$ ($+\infty$ или $-\infty$).</li>
          <li><em>Точка неопределённости (существенный разрыв):</em> хотя бы один из односторонних пределов вообще не существует (ни конечный, ни бесконечный).</li>
        </ul>
      </li>
    </ol>
  </li>
</ul>
<details class="note-details">
  <summary>Примеры из конспекта на все 4 типа разрывов</summary>
  <ol>
    <li><strong>Устранимый разрыв:</strong> $f(x) = \dfrac{x^3 - 2x^2 - 8x}{x}$ в точке $x_0 = 0$. Значение $f(0)$ не определено, но
      $$\lim_{x \to 0} \frac{x(x^2 - 2x - 8)}{x} = \lim_{x \to 0} (x^2 - 2x - 8) = -8.$$
      Если доопределить $f(0) = -8$, функция станет непрерывной в $x_0 = 0$.
    </li>
    <li><strong>Конечный скачок:</strong> $f(x) = \begin{cases} 3x - 2, & x \lt 3, \\ x^2 - 7, & x \ge 3 \end{cases}$ в точке $x_0 = 3$. Находим односторонние пределы:
      $$f(3 - 0) = \lim_{x \to 3 - 0} (3x - 2) = 7, \qquad f(3 + 0) = \lim_{x \to 3 + 0} (x^2 - 7) = 2.$$
      Так как пределы конечны и $7 \neq 2$, $x_0 = 3$ — точка конечного скачка (разрыв I рода, скачок равен $5$).
    </li>
    <li><strong>Бесконечный скачок:</strong> $f(x) = \dfrac{1}{x - 2}$ в точке $x_0 = 2$: $f(2 - 0) = -\infty$, $f(2 + 0) = +\infty$ (разрыв II рода).</li>
    <li><strong>Точка неопределённости:</strong> $f(x) = \cos\dfrac{2}{x}$ (или $f(x) = \sin\dfrac{1}{x}$) в точке $x_0 = 0$. При $x \to 0 \pm 0$ функция бесконечно колеблется между $-1$ и $1$, односторонние пределы не существуют (разрыв II рода).</li>
  </ol>
</details>
`,

  26: String.raw`
<ul>
  <li><strong>Основные элементарные функции</strong> (6 классов):
    <ol>
      <li>постоянная: $y = C$ ($D = \mathbb{R}$);</li>
      <li>степенная: $y = x^\alpha$, $\alpha \in \mathbb{R}$;</li>
      <li>показательная: $y = a^x$, $a \gt 0,\; a \neq 1$ ($D = \mathbb{R}$);</li>
      <li>логарифмическая: $y = \log_a x$, $a \gt 0,\; a \neq 1$ ($D = (0; +\infty)$);</li>
      <li>тригонометрические: $\sin x,\; \cos x,\; \operatorname{tg} x,\; \operatorname{ctg} x$;</li>
      <li>обратные тригонометрические: $\arcsin x,\; \arccos x,\; \operatorname{arctg} x,\; \operatorname{arcctg} x$.</li>
    </ol>
  </li>
  <li><strong>Теорема 1 (непрерывность основных элементарных функций):</strong> всякая основная элементарная функция непрерывна в каждой точке своей области определения $D(f)$.</li>
  <li><strong>Теорема 2 (операции над непрерывными функциями):</strong>
    <ul>
      <li><em>Арифметические операции:</em> если $f(x)$ и $g(x)$ непрерывны в точке $x_0$, то функции $f(x) \pm g(x)$, $f(x) \cdot g(x)$ и $\dfrac{f(x)}{g(x)}$ (при $g(x_0) \neq 0$) также непрерывны в $x_0$.</li>
      <li><em>Сложная функция:</em> если $u = \varphi(x)$ непрерывна в $x_0$, а $y = f(u)$ непрерывна в $u_0 = \varphi(x_0)$, то сложная функция $y = f(\varphi(x))$ непрерывна в $x_0$.</li>
      <li><em>Обратная функция:</em> если $y = f(x)$ строго монотонна и непрерывна на промежутке $I$, то обратная функция $x = f^{-1}(y)$ непрерывна на соответствующем промежутке значений $f(I)$.</li>
    </ul>
  </li>
  <li><strong>Следствие (непрерывность элементарных функций):</strong> всякая <em>элементарная функция</em> (полученная из основных конечным числом арифметических операций и суперпозиций) непрерывна в каждой точке своей области определения. <em>(В частности, для неё предел в любой внутренней точке $D(f)$ равен значению функции: $\lim\limits_{x \to x_0} f(x) = f(x_0)$.)</em></li>
</ul>
<details class="note-details">
  <summary>Схема доказательства непрерывности основных функций (через $\Delta y \to 0$)</summary>
  <ol>
    <li><strong>$y = C$ и $y = x$:</strong> для $y = C$ имеем $\Delta y = C - C = 0 \to 0$; для $y = x$ имеем $\Delta y = (x_0 + \Delta x) - x_0 = \Delta x \to 0$ при $\Delta x \to 0$. Отсюда по арифметическим операциям непрерывны все многочлены $P(x)$ и рациональные дроби (там, где знаменатель не равен нулю).</li>
    <li><strong>$y = \sin x$ и $y = \cos x$:</strong> используя $|\sin t| \le |t|$ (из геометрического вывода первого замечательного предела) и $|\cos\alpha| \le 1$:
      $$|\Delta y| = |\sin(x_0 + \Delta x) - \sin x_0| = 2\left|\sin\frac{\Delta x}{2}\right|\cdot\left|\cos\left(x_0 + \frac{\Delta x}{2}\right)\right| \le 2\cdot\frac{|\Delta x|}{2}\cdot 1 = |\Delta x| \xrightarrow[\Delta x \to 0]{} 0.$$
      Для $\cos x$ аналогично (или через $\cos x = \sin\left(x + \frac{\pi}{2}\right)$). Тогда $\operatorname{tg} x = \dfrac{\sin x}{\cos x}$ и $\operatorname{ctg} x = \dfrac{\cos x}{\sin x}$ непрерывны в своих $D(f)$ как частные непрерывных функций.
    </li>
    <li><strong>Обратные тригонометрические ($\arcsin x$, $\arccos x$, $\operatorname{arctg} x$, $\operatorname{arcctg} x$):</strong> непрерывны на своих областях определения как обратные к строго монотонным и непрерывным тригонометрическим функциям на соответствующих промежутках.</li>
    <li><strong>$y = a^x$, $y = \log_a x$, $y = x^\alpha$:</strong> для $y = a^x$ приращение $\Delta y = a^{x_0}(a^{\Delta x} - 1) \to 0$ при $\Delta x \to 0$ (так как $\lim\limits_{\Delta x \to 0} a^{\Delta x} = 1$). Логарифм $y = \log_a x$ непрерывен при $x \gt 0$ как обратная функция к $a^x$. Степенная функция $y = x^\alpha = e^{\alpha \ln x}$ при $x \gt 0$ непрерывна как сложная функция (а для целых и рациональных показателей также на соответствующих частях $D(f)$).</li>
  </ol>
</details>
`
});