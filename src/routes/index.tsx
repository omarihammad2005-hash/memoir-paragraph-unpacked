import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "من سيرة جبرا — تحليل الفقرة العاشرة" },
      { name: "description", content: "شرح وتحليل الفقرة العاشرة من درس من سيرة جبرا: صندوق الدنيا وسينما ببلاش." },
      { property: "og:title", content: "من سيرة جبرا — الفقرة العاشرة" },
      { property: "og:description", content: "الفكرة العامة، الأفكار، الشرح، المفردات، البلاغة، الإعراب والأسئلة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["text", "النص"], ["idea", "الفكرة العامة"], ["main", "الأفكار"], ["explain", "الشرح"],
  ["vocab", "المفردات"], ["rhet", "البلاغة"], ["irab", "الإعراب"], ["qa", "الأسئلة"], ["end", "الخاتمة"],
];

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-20 px-5 py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="badge-num">{n}</span>
        <h2 className="font-display text-3xl text-primary md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Index() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-background font-body text-foreground">
      <nav className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl gap-4 overflow-x-auto px-4 py-3 text-sm">
          {nav.map(([id, l]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap text-muted-foreground hover:text-primary">{l}</a>
          ))}
        </div>
      </nav>

      <header className="hero">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center md:py-32">
          <p className="mb-4 text-accent">درس من سيرة جبرا · جبرا إبراهيم جبرا</p>
          <h1 className="font-display text-5xl leading-tight md:text-7xl">سينما ببلاش!</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg opacity-85">تحليل الفقرة العاشرة: حكاية صندوق الدنيا، والكتاب الذي صار قصاصاتٍ ثم رماداً.</p>
          <a href="#text" className="btn-hero mt-8 inline-block">ابدأ العرض</a>
        </div>
      </header>

      <Section id="text" n="١" title="النص الأصلي">
        <blockquote className="card-quote">
          «بعد ساعتين أو ثلاث، كان كل شيء قد اكتمل إلا الصور، أسرع عبده إلى البيت، ثم عاد ومعه ثلاث صور فيتوغرافية أو أربع كالحة من صور العائلة، لم تعجبني كثيراً، وعندها تذكرت كتاب أخي الإنجليزي. كان أخي غائباً مع أصحابه، وجئت بمقص أمي، ورحنا نقص الصور من الكتاب ورقة ورقة، ونلصقها على الشريط، حتى لم يبق من الكتاب إلا القصاصات، ولكي لا ينفضح أمرنا بشأنه، اقترح عبده أن نحرق تلك القصاصات، ونتخلص منها، وهذا بالضبط ما فعلنا: خرجنا إلى الزقاق، وأشعلنا النار فيها، وهكذا، في دقيقتين، أخفينا معالم سطونا على الكتاب، وأخذنا صندوق الدنيا إلى أصحابنا نفرجهم عليه، ونثير فيهم الدهشة والغيرة، سميناه السينما، «سينما ببلاش! سينما بلا مصاري!» هكذا كنا نصيح.»
        </blockquote>
      </Section>

      <Section id="idea" n="٢" title="الفكرة العامة">
        <div className="card text-center text-xl leading-loose">
          إتمام جبرا وصديقه عبده صنعَ «صندوق الدنيا» بصورٍ قصّاها من كتاب أخيه، ثم عرضه على الأصحاب فخراً باسم «السينما».
        </div>
      </Section>

      <Section id="main" n="٣" title="الأفكار الرئيسة">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["اكتمال الصندوق", "اكتمل الصندوق إلا الصور، وصور العائلة الكالحة لم تُرضِ جبرا."],
            ["السطو على الكتاب", "قصّ الصور من كتاب الأخ الإنجليزي، ثم حرق القصاصات لإخفاء الأمر."],
            ["سينما ببلاش", "عرض الصندوق على الأصحاب وإثارة دهشتهم وغيرتهم."],
          ].map(([t, d], i) => (
            <div key={t} className="card">
              <span className="text-3xl text-accent font-display">{["أولاً", "ثانياً", "ثالثاً"][i]}</span>
              <h3 className="mt-2 text-lg font-bold text-primary">{t}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="explain" n="٤" title="الشرح المبسّط">
        <div className="card space-y-4 text-lg leading-loose">
          <p>بعد ساعات من العمل أوشك الصندوق على الاكتمال، ولم ينقصه سوى الصور. أحضر عبده صوراً قديمة باهتة من صور عائلته، لكنها لم تُعجب جبرا، فتذكّر كتاب أخيه الإنجليزي المليء بالصور.</p>
          <p>استغلّ الطفلان غياب الأخ، فأحضر جبرا مقصّ أمه، وأخذا يقصّان الصور ورقةً ورقة ويلصقانها على الشريط حتى لم يبقَ من الكتاب إلا القصاصات.</p>
          <p>وخوفاً من انكشاف فعلتهما، أحرقا القصاصات في الزقاق خلال دقيقتين، ثم حملا صندوقهما إلى الأصحاب يعرضانه عليهم وينادِيان بفخر: «سينما ببلاش! سينما بلا مصاري!»</p>
          <p className="text-primary font-bold">يكشف المقطع براءة الطفولة وشغفها بالابتكار، ممزوجين بشقاوة لطيفة.</p>
        </div>
      </Section>

      <Section id="vocab" n="٥" title="المفردات ومعانيها">
        <div className="card overflow-hidden p-0">
          <table className="w-full text-right text-lg">
            <thead className="bg-primary text-primary-foreground">
              <tr><th className="p-4">الكلمة</th><th className="p-4">معناها</th></tr>
            </thead>
            <tbody>
              {[
                ["كالحة", "باهتة اللون، عابسة المنظر"],
                ["القصاصات", "ما تبقّى بعد القصّ من الورق"],
                ["ينفضح", "ينكشف ويظهر"],
                ["الزقاق", "الطريق الضيق بين البيوت"],
                ["معالم", "الآثار والعلامات الدالّة (مفردها: مَعلَم)"],
                ["سطونا", "اعتداؤنا وأخذنا الشيء خِلسة"],
                ["نفرّجهم", "نجعلهم يتفرّجون"],
                ["ببلاش / بلا مصاري", "مجاناً، بلا نقود (عامية)"],
              ].map(([w, m]) => (
                <tr key={w} className="border-t border-border even:bg-muted">
                  <td className="p-4 font-bold text-primary">{w}</td><td className="p-4">{m}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="rhet" n="٦" title="البلاغة والدلالات">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["«صور كالحة»", "استعارة مكنية؛ شبّه الصور بإنسان عابس الوجه، دلالة على قِدمها وبهتانها."],
            ["«ورقة ورقة»", "التكرار يدل على التدرّج والدقة واستمرار القصّ حتى النهاية."],
            ["«سطونا على الكتاب»", "تعبير فيه مبالغة ودعابة؛ صوّر فعلهما الطفولي بعملية سطو."],
            ["«سينما ببلاش!»", "توظيف العامية يمنح النص واقعية وعفوية ويعكس براءة الطفولة."],
            ["«الدهشة والغيرة»", "دلالة على نجاح الابتكار وتميّزه بين الأصحاب."],
            ["«في دقيقتين»", "دلالة على السرعة والخوف من انكشاف الأمر."],
          ].map(([t, d]) => (
            <div key={t} className="card">
              <h3 className="font-display text-2xl text-accent">{t}</h3>
              <p className="mt-2 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="irab" n="٧" title="الإعراب">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            ["كان أخي غائباً", [
              ["كان", "فعل ماضٍ ناقص مبني على الفتح."],
              ["أخي", "اسم كان مرفوع وعلامة رفعه الضمة المقدّرة على ما قبل الياء، والياء ضمير متصل مبني في محل جر بالإضافة."],
              ["غائباً", "خبر كان منصوب وعلامة نصبه الفتحة الظاهرة."],
            ]],
            ["أشعلنا النارَ", [
              ["أشعلنا", "فعل ماضٍ مبني على السكون لاتصاله بـ«نا»، و«نا» ضمير متصل مبني في محل رفع فاعل."],
              ["النارَ", "مفعول به منصوب وعلامة نصبه الفتحة الظاهرة."],
            ]],
          ].map(([s, rows]) => (
            <div key={s as string} className="card">
              <h3 className="mb-4 font-display text-3xl text-primary">«{s as string}»</h3>
              <ul className="space-y-3">
                {(rows as string[][]).map(([w, e]) => (
                  <li key={w}><span className="font-bold text-accent">{w}: </span>{e}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="qa" n="٨" title="أسئلة الفهم والاستيعاب">
        <div className="space-y-3">
          {[
            ["ما الذي كان ينقص الصندوق؟", "الصور فقط."],
            ["لماذا لم تُعجب جبرا صور عبده؟", "لأنها كانت كالحة باهتة من صور العائلة."],
            ["من أين حصل الطفلان على الصور؟", "قصّاها من كتاب أخي جبرا الإنجليزي."],
            ["لماذا أحرقا القصاصات؟", "كي لا ينفضح أمرهما ويُكتشف ما فعلاه بالكتاب."],
            ["ماذا سمّيا الصندوق؟ وبمَ كانا يصيحان؟", "سمّياه السينما، وكانا يصيحان: «سينما ببلاش! سينما بلا مصاري!»"],
          ].map(([q, a]) => (
            <details key={q} className="card group cursor-pointer">
              <summary className="text-lg font-bold text-primary">{q}</summary>
              <p className="mt-3 border-t border-border pt-3 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="end" n="٩" title="العبرة والخاتمة">
        <div className="hero rounded-2xl p-8 text-center md:p-12">
          <p className="text-xl leading-loose">الخيال والإبداع يصنعان من الأشياء البسيطة متعةً كبيرة، لكن ينبغي ألا يكون الإبداع على حساب ممتلكات الآخرين، فالأمانة واحترام حقوق الغير قيمةٌ لا تقلّ عن الابتكار.</p>
          <p className="mt-6 font-display text-3xl text-accent">شكراً لحسن الإصغاء</p>
        </div>
      </Section>
      <footer className="py-8 text-center text-sm text-muted-foreground">من سيرة جبرا · الفقرة العاشرة</footer>
    </div>
  );
}
