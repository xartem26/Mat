Object.assign(window.NOTES_CONTENT, {
  4: String.raw`
<ul>
  <li><strong>Упорядоченная пара</strong> действительных чисел $a$ и $b$ — пара, в которой указано, какое число первое, а какое второе. Обозначают $\alpha = (a; b)$, $\beta = (c; d)$, где $a, b, c, d \in \mathbb{R}$. Порядок важен: $(a; b) \neq (b; a)$ при $a \neq b$.</li>
  <li><strong>Равенство:</strong> $\alpha = \beta \iff a = c \text{ и } b = d$.</li>
  <li><strong>Сумма:</strong> $\alpha + \beta = (a + c;\, b + d)$.</li>
  <li><strong>Разность:</strong> $\alpha - \beta = (a - c;\, b - d)$.</li>
  <li><strong>Произведение:</strong> $\alpha \cdot \beta = (ac - bd;\, bc + ad)$.</li>
  <li><strong>Частное</strong> (при $\beta \neq (0; 0)$, то есть $c^2 + d^2 \neq 0$): такая упорядоченная пара $\gamma = (x; y)$, что $\gamma \cdot \beta = \alpha$.
    $$\frac{\alpha}{\beta} = \left(\frac{ac + bd}{c^2 + d^2};\, \frac{bc - ad}{c^2 + d^2}\right)$$
  </li>
  <li><strong>Связь с $\mathbb{R}$:</strong> пары вида $(a; 0)$ отождествляются с действительными числами $a$, так как действия над ними совпадают с обычной арифметикой в $\mathbb{R}$.</li>
</ul>
<details class="note-details">
  <summary>Вывод формулы деления</summary>
  <p>Из условия $(x; y)\cdot(c; d) = (a; b)$ получаем $(cx - dy;\, dx + cy) = (a; b)$, откуда следует система линейных уравнений:</p>
  $$\begin{cases} cx - dy = a, \\ dx + cy = b. \end{cases}$$
  <p>Умножаем первое уравнение на $c$, второе на $d$ и складываем: $(c^2 + d^2)x = ac + bd \implies x = \dfrac{ac + bd}{c^2 + d^2}$.</p>
  <p>Умножаем первое уравнение на $-d$, второе на $c$ и складываем: $(c^2 + d^2)y = bc - ad \implies y = \dfrac{bc - ad}{c^2 + d^2}$. При $\beta \neq (0; 0)$ знаменатель $c^2 + d^2 \neq 0$.</p>
</details>
`,

  5: String.raw`
<ul>
  <li><strong>Определение:</strong> <em>комплексным числом</em> $z$ называется упорядоченная пара действительных чисел: $z = (x; y)$, где $x, y \in \mathbb{R}$. Множество всех комплексных чисел обозначается $\mathbb{C}$.</li>
  <li><strong>Мнимая единица:</strong> пара $i = (0; 1)$. По правилу умножения пар:
    $$i^2 = (0; 1)\cdot(0; 1) = (0\cdot 0 - 1\cdot 1;\, 1\cdot 0 + 0\cdot 1) = (-1; 0) = -1.$$
  </li>
  <li><strong>Вывод алгебраической формы:</strong>
    $$z = (x; y) = (x; 0) + (0; y) = (x; 0) + (y; 0)\cdot(0; 1) = x + iy.$$
  </li>
  <li><strong>Алгебраическая форма записи:</strong> $z = x + iy$, где $x = \operatorname{Re} z$ — <em>действительная часть</em>, $y = \operatorname{Im} z$ — <em>мнимая часть</em> числа $z$.</li>
  <li><strong>Равенство:</strong> $x_1 + iy_1 = x_2 + iy_2 \iff x_1 = x_2 \text{ и } y_1 = y_2$.</li>
  <li><strong>Сопряжённое число:</strong> комплексно сопряжённым к $z = x + iy$ называется число $\bar{z} = x - iy$. Оно обладает свойством $z\cdot\bar{z} = x^2 + y^2 \in \mathbb{R}$ (и $z\cdot\bar{z} \gt 0$ при $z \neq 0$).</li>
  <li><strong>Арифметические операции</strong> для $z_1 = x_1 + iy_1$ и $z_2 = x_2 + iy_2$:
    <ul>
      <li>$z_1 + z_2 = (x_1 + x_2) + i(y_1 + y_2)$;</li>
      <li>$z_1 - z_2 = (x_1 - x_2) + i(y_1 - y_2)$;</li>
      <li>$z_1 \cdot z_2 = (x_1 x_2 - y_1 y_2) + i(y_1 x_2 + x_1 y_2)$ (скобки раскрываются как для многочленов с учётом $i^2 = -1$);</li>
      <li>Деление при $z_2 \neq 0$ (умножаем числитель и знаменатель на $\bar{z}_2$):
        $$\frac{z_1}{z_2} = \frac{(x_1 + iy_1)(x_2 - iy_2)}{(x_2 + iy_2)(x_2 - iy_2)} = \frac{x_1 x_2 + y_1 y_2}{x_2^2 + y_2^2} + i\,\frac{y_1 x_2 - x_1 y_2}{x_2^2 + y_2^2}.$$
      </li>
    </ul>
  </li>
</ul>
<details class="note-details">
  <summary>Пример из конспекта ($z_1 = -1 + 2i$, $z_2 = 3 - 4i$)</summary>
  <ul>
    <li>$z_1 + z_2 = (-1 + 3) + i(2 - 4) = 2 - 2i$.</li>
    <li>$z_1 - z_2 = (-1 - 3) + i(2 - (-4)) = -4 + 6i$.</li>
    <li>$z_1 \cdot z_2 = (-1 + 2i)(3 - 4i) = -3 + 4i + 6i - 8i^2 = 5 + 10i$.</li>
    <li>$\dfrac{z_1}{z_2} = \dfrac{(-1 + 2i)(3 + 4i)}{(3 - 4i)(3 + 4i)} = \dfrac{-3 - 4i + 6i + 8i^2}{9 + 16} = -\dfrac{11}{25} + \dfrac{2}{25}i$.</li>
  </ul>
</details>
`,

  6: String.raw`
<ul>
  <li><strong>Комплексная плоскость:</strong> числу $z = x + iy$ соответствует точка $M(x; y)$ (или радиус-вектор $\overrightarrow{OM}$). Ось $Ox$ — действительная, ось $Oy$ — мнимая.</li>
  <li><strong>Модуль</strong> комплексного числа $z = x + iy$: неотрицательное число
    $$r = |z| = |\overrightarrow{OM}| = \sqrt{x^2 + y^2}.$$
  </li>
  <li><strong>Аргумент</strong> $\operatorname{Arg} z$ (определён при $z \neq 0$): угол $\varphi$, на который нужно повернуть положительную полуось $Ox$ до совпадения по направлению с вектором $\overrightarrow{OM}$ (против часовой стрелки — «$+$», по часовой — «$-$»). Все аргументы отличаются на $2\pi k$ ($k \in \mathbb{Z}$): $\operatorname{Arg} z = \arg z + 2\pi k$. Для $z = 0$ аргумент не определён.</li>
  <li><strong>Главное значение аргумента</strong> $\arg z$: единственный угол из полуинтервала $(-\pi; \pi]$ (иногда используют $[0; 2\pi)$ — тогда к отрицательным углам прибавляют $2\pi$):
    $$\arg z = \begin{cases} \operatorname{arctg}\dfrac{y}{x}, & x \gt 0 \;\text{(I, IV четв. и } Ox^+\text{)}, \\ \pi + \operatorname{arctg}\dfrac{y}{x}, & x \lt 0,\; y \ge 0 \;\text{(II четв. и } Ox^-\text{)}, \\ -\pi + \operatorname{arctg}\dfrac{y}{x}, & x \lt 0,\; y \lt 0 \;\text{(III четв.)}, \\ \dfrac{\pi}{2}, & x = 0,\; y \gt 0, \\ -\dfrac{\pi}{2}, & x = 0,\; y \lt 0. \end{cases}$$
  </li>
  <li><strong>Тригонометрическая форма</strong> (для $z \neq 0$): поскольку $x = r\cos\varphi$ и $y = r\sin\varphi$, получаем запись
    $$z = r(\cos\varphi + i\sin\varphi), \qquad r = |z| \gt 0,\quad \varphi = \operatorname{Arg} z.$$
    Два числа $r_1(\cos\varphi_1 + i\sin\varphi_1)$ и $r_2(\cos\varphi_2 + i\sin\varphi_2)$ равны тогда и только тогда, когда $r_1 = r_2$ и $\varphi_1 = \varphi_2 + 2\pi k$ ($k \in \mathbb{Z}$).
  </li>
  <li><strong>Теорема (умножение и деление).</strong> Пусть $z_1 = r_1(\cos\varphi_1 + i\sin\varphi_1)$ и $z_2 = r_2(\cos\varphi_2 + i\sin\varphi_2)$. Тогда:
    $$z_1 \cdot z_2 = r_1 r_2\big(\cos(\varphi_1 + \varphi_2) + i\sin(\varphi_1 + \varphi_2)\big),$$
    $$\frac{z_1}{z_2} = \frac{r_1}{r_2}\big(\cos(\varphi_1 - \varphi_2) + i\sin(\varphi_1 - \varphi_2)\big) \qquad (z_2 \neq 0).$$
    <em>(Сложение и вычитание выполняют в алгебраической форме.)</em>
  </li>
  <li><strong>Следствия</strong> (при $z_1, z_2 \neq 0$):
    $$|z_1 z_2| = |z_1|\cdot|z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|},$$
    $$\operatorname{Arg}(z_1 z_2) = \operatorname{Arg} z_1 + \operatorname{Arg} z_2, \qquad \operatorname{Arg}\left(\frac{z_1}{z_2}\right) = \operatorname{Arg} z_1 - \operatorname{Arg} z_2$$
    (равенства для $\operatorname{Arg}$ понимаются с точностью до слагаемого $2\pi k$, $k \in \mathbb{Z}$).
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство теоремы об умножении и делении</summary>
  <p><strong>Умножение:</strong> раскрываем скобки и применяем формулы косинуса и синуса суммы:</p>
  $$z_1 z_2 = r_1 r_2\big[(\cos\varphi_1\cos\varphi_2 - \sin\varphi_1\sin\varphi_2) + i(\sin\varphi_1\cos\varphi_2 + \cos\varphi_1\sin\varphi_2)\big] = r_1 r_2\big(\cos(\varphi_1 + \varphi_2) + i\sin(\varphi_1 + \varphi_2)\big).$$
  <p><strong>Деление</strong> ($r_2 \gt 0$): домножаем числитель и знаменатель на $\cos\varphi_2 - i\sin\varphi_2$, учитывая $\cos^2\varphi_2 + \sin^2\varphi_2 = 1$, и применяем формулы разности углов:</p>
  $$\frac{z_1}{z_2} = \frac{r_1}{r_2}\cdot\frac{(\cos\varphi_1 + i\sin\varphi_1)(\cos\varphi_2 - i\sin\varphi_2)}{\cos^2\varphi_2 + \sin^2\varphi_2} = \frac{r_1}{r_2}\big[(\cos\varphi_1\cos\varphi_2 + \sin\varphi_1\sin\varphi_2) + i(\sin\varphi_1\cos\varphi_2 - \cos\varphi_1\sin\varphi_2)\big] = \frac{r_1}{r_2}\big(\cos(\varphi_1 - \varphi_2) + i\sin(\varphi_1 - \varphi_2)\big).$$
</details>
<details class="note-details">
  <summary>Примеры из конспекта</summary>
  <ol>
    <li>$z = -5 \implies x = -5,\; y = 0$: $r = 5$, $\varphi = \pi \implies z = 5(\cos\pi + i\sin\pi)$.</li>
    <li>$z = (1 - \sqrt{2})i \implies x = 0,\; y = 1 - \sqrt{2} \lt 0$: $r = |1 - \sqrt{2}| = \sqrt{2} - 1$, $\varphi = -\dfrac{\pi}{2}$ (на $[0; 2\pi)$ угол равен $\dfrac{3\pi}{2}$) $\implies z = (\sqrt{2} - 1)\left(\cos\left(-\dfrac{\pi}{2}\right) + i\sin\left(-\dfrac{\pi}{2}\right)\right)$.</li>
    <li>$z = \dfrac{-1 - i}{2} = -\dfrac{1}{2} - \dfrac{1}{2}i$ (III четв.): $r = \sqrt{\dfrac{1}{4} + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$, $\varphi = -\pi + \operatorname{arctg} 1 = -\dfrac{3\pi}{4} \implies z = \dfrac{\sqrt{2}}{2}\left(\cos\left(-\dfrac{3\pi}{4}\right) + i\sin\left(-\dfrac{3\pi}{4}\right)\right)$.</li>
  </ol>
</details>
<details class="note-details">
  <summary>Для практики: множества точек на комплексной плоскости</summary>
  <ul>
    <li>$|z - z_0| = R$ — окружность с центром $z_0$ и радиусом $R$ ($|z - z_0| \lt R$ — открытый круг, $\le R$ — замкнутый круг, $\gt R$ — внешность круга).</li>
    <li>$\arg(z - z_0) = \alpha$ — луч из точки $z_0$ под углом $\alpha$ к положительной полуоси $Ox$, исключая точку $z = z_0$.</li>
  </ul>
</details>
`,

  7: String.raw`
<ul>
  <li><strong>Теорема (формула Муавра).</strong> Для $z = r(\cos\varphi + i\sin\varphi)$ и любого целого $n \in \mathbb{Z}$ (при $n \le 0$ предполагается $z \neq 0$) справедливо равенство:
    $$z^n = r^n(\cos n\varphi + i\sin n\varphi).$$
  </li>
  <li><strong>Формулы (соотношения) Эйлера:</strong> для любого $\varphi \in \mathbb{R}$
    $$e^{i\varphi} = \cos\varphi + i\sin\varphi, \qquad e^{-i\varphi} = \cos\varphi - i\sin\varphi.$$
    Отсюда получаются полезные следствия:
    $$\cos\varphi = \frac{e^{i\varphi} + e^{-i\varphi}}{2}, \qquad \sin\varphi = \frac{e^{i\varphi} - e^{-i\varphi}}{2i}.$$
  </li>
  <li><strong>Показательная форма</strong> комплексного числа $z \neq 0$:
    $$z = r e^{i\varphi}, \qquad r = |z| \gt 0,\quad \varphi = \operatorname{Arg} z.$$
  </li>
  <li><strong>Арифметические операции в показательной форме</strong> (для $z_1 = r_1 e^{i\varphi_1}$, $z_2 = r_2 e^{i\varphi_2}$, $z = r e^{i\varphi}$):
    <ul>
      <li>Умножение: $z_1 \cdot z_2 = r_1 r_2\, e^{i(\varphi_1 + \varphi_2)}$;</li>
      <li>Деление ($z_2 \neq 0$): $\dfrac{z_1}{z_2} = \dfrac{r_1}{r_2}\, e^{i(\varphi_1 - \varphi_2)}$;</li>
      <li>Возведение в целую степень ($n \in \mathbb{Z}$, при $n \le 0$ нужно $z \neq 0$): $z^n = r^n e^{in\varphi}$.</li>
    </ul>
    <em>(Сложение и вычитание выполняют, переходя к алгебраической форме.)</em>
  </li>
</ul>
<details class="note-details">
  <summary>Доказательство формулы Муавра (3 случая)</summary>
  <ol>
    <li><strong>$n \in \mathbb{N}$</strong> (методом математической индукции):
      <ul>
        <li><em>База ($n = 1$):</em> $z^1 = r^1(\cos\varphi + i\sin\varphi)$ — очевидно.</li>
        <li><em>Шаг:</em> пусть $z^k = r^k(\cos k\varphi + i\sin k\varphi)$. По теореме об умножении:
          $$z^{k+1} = z^k \cdot z = r^k \cdot r\big(\cos(k\varphi + \varphi) + i\sin(k\varphi + \varphi)\big) = r^{k+1}\big(\cos(k+1)\varphi + i\sin(k+1)\varphi\big).$$
        </li>
      </ul>
    </li>
    <li><strong>$n = 0$</strong> ($z \neq 0$): слева $z^0 = 1$, справа $r^0(\cos 0 + i\sin 0) = 1 \cdot (1 + 0) = 1$.</li>
    <li><strong>Отрицательные целые</strong> ($-n$, где $n \in \mathbb{N}$, $z \neq 0$):
      $$z^{-n} = \frac{1}{z^n} = \frac{1}{r^n(\cos n\varphi + i\sin n\varphi)} = r^{-n}\cdot\frac{\cos n\varphi - i\sin n\varphi}{\cos^2 n\varphi + \sin^2 n\varphi} = r^{-n}\big(\cos(-n\varphi) + i\sin(-n\varphi)\big).$$
    </li>
  </ol>
</details>
<details class="note-details">
  <summary>Пример из конспекта: вычислить $(1 - i\sqrt{3})^{15}$</summary>
  <p>Для $z = 1 - i\sqrt{3}$ (IV четв.): $r = \sqrt{1 + 3} = 2$, $\varphi = \operatorname{arctg}(-\sqrt{3}) = -\dfrac{\pi}{3}$. Тогда $z = 2\left(\cos\left(-\dfrac{\pi}{3}\right) + i\sin\left(-\dfrac{\pi}{3}\right)\right)$, и по формуле Муавра:</p>
  $$z^{15} = 2^{15}\big(\cos(-5\pi) + i\sin(-5\pi)\big) = 2^{15}(\cos\pi + i\sin\pi) = 2^{15}(-1 + 0) = -32768.$$
</details>
`,

  8: String.raw`
<ul>
  <li><strong>Определение:</strong> <em>корнем $n$-й степени</em> ($n \in \mathbb{N}$, $n \ge 2$) из комплексного числа $z$ называется такое комплексное число $w$, что $w^n = z$. Запись: $\sqrt[n]{z} = w \iff w^n = z$. При $z = 0$ существует единственный корень $w = 0$.</li>
  <li><strong>Вывод формулы</strong> (для $z \neq 0$): пусть $z = r(\cos\varphi + i\sin\varphi)$ — данное число ($r \gt 0$), а $w = \rho(\cos\theta + i\sin\theta)$ — искомый корень ($\rho \gt 0$). По формуле Муавра:
    $$w^n = z \iff \rho^n(\cos n\theta + i\sin n\theta) = r(\cos\varphi + i\sin\varphi) \iff \begin{cases} \rho^n = r, \\ n\theta = \varphi + 2\pi k,\; k \in \mathbb{Z} \end{cases} \iff \begin{cases} \rho = \sqrt[n]{r}, \\ \theta_k = \dfrac{\varphi + 2\pi k}{n},\; k \in \mathbb{Z}, \end{cases}$$
    где $\sqrt[n]{r}$ — арифметический (положительный действительный) корень.
  </li>
  <li><strong>Итоговая формула:</strong> для $z \neq 0$ существует ровно $n$ различных значений корня (в тригонометрической и показательной формах):
    $$w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + 2\pi k}{n} + i\sin\frac{\varphi + 2\pi k}{n}\right) = \sqrt[n]{r}\,e^{i\frac{\varphi + 2\pi k}{n}}, \qquad k = 0, 1, \dots, n - 1.$$
  </li>
  <li><strong>Почему корней ровно $n$:</strong> при $k = 0, 1, \dots, n - 1$ разность любых двух углов $\theta_{k_2} - \theta_{k_1} = \dfrac{2\pi(k_2 - k_1)}{n}$ строго меньше $2\pi$ и не равна $0$, поэтому все $w_0, \dots, w_{n-1}$ различны. Для любого другого $k \in \mathbb{Z}$ разделим $k$ с остатком на $n$: $k = qn + m$ ($q \in \mathbb{Z}$, $0 \le m \le n - 1$). Тогда $\theta_k = \theta_m + 2\pi q$, и из-за $2\pi$-периодичности синуса и косинуса получаем $w_k = w_m$.</li>
  <li><strong>Геометрический смысл:</strong> точки $w_0, \dots, w_{n-1}$ лежат на окружности радиуса $\sqrt[n]{r}$ с центром в начале координат и являются вершинами правильного $n$-угольника (соседние повёрнуты друг относительно друга на угол $\dfrac{2\pi}{n}$).</li>
</ul>
<details class="note-details">
  <summary>Пример из конспекта: найти все значения $\sqrt[4]{-1}$</summary>
  <p>Для $z = -1$: $r = 1$, $\varphi = \pi$. Получаем $w_k = \sqrt[4]{1}\left(\cos\dfrac{\pi + 2\pi k}{4} + i\sin\dfrac{\pi + 2\pi k}{4}\right)$ при $k = 0, 1, 2, 3$:</p>
  <ul>
    <li>$w_0 = \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}$;</li>
    <li>$w_1 = \cos\dfrac{3\pi}{4} + i\sin\dfrac{3\pi}{4} = -\dfrac{\sqrt{2}}{2} + i\dfrac{\sqrt{2}}{2}$;</li>
    <li>$w_2 = \cos\dfrac{5\pi}{4} + i\sin\dfrac{5\pi}{4} = -\dfrac{\sqrt{2}}{2} - i\dfrac{\sqrt{2}}{2}$;</li>
    <li>$w_3 = \cos\dfrac{7\pi}{4} + i\sin\dfrac{7\pi}{4} = \dfrac{\sqrt{2}}{2} - i\dfrac{\sqrt{2}}{2}$.</li>
  </ul>
  <p>На плоскости эти 4 точки образуют квадрат, вписанный в единичную окружность.</p>
</details>
`
});