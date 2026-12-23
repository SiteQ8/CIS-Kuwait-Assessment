# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> CIS Kuwait Assessment

<!-- film -->
![Ten seconds of the tool: a made-up authority answers the questions on service providers, and its score of 47% appears with the five controls to start with](docs/about/flow-en.gif)

Short questions that show a government body in Kuwait where it stands on the CIS Controls.

**[Open it](https://siteq8.github.io/CIS-Kuwait-Assessment/)** | [How it works](https://siteq8.github.io/CIS-Kuwait-Assessment/about/en/) | [بالعربية](#الاستخدام--how-to-use-it)
<!-- /film -->

<div dir="rtl">

لكل ضابط من الضوابط الثمانية عشر في إصدارها 8.1 أربعة أسئلة، وهي 72 سؤالا بالعربية والإنجليزية، ثم تظهر نسبة كل ضابط والخمسة التي تبدأ بها الجهة، ولا يغادر متصفحك شيء مما تكتبه.

</div>

Four questions for each of the 18 controls of version 8.1, 72 in all, in Arabic and English. Every control gets a score, the five lowest are listed as the place to start, and nothing you write leaves the browser.

## الاستخدام | How to use it

<div dir="rtl">

<!-- film-ar -->
![عشر ثوان من الأداة، جهة مختلقة تجيب عن أسئلة مقدمي الخدمات فتظهر نتيجتها 47% ومعها الضوابط الخمسة التي تبدأ بها](docs/about/flow.gif)

أسئلة قصيرة تعرف منها الجهة الحكومية موقعها من ضوابط CIS.

**[افتحها](https://siteq8.github.io/CIS-Kuwait-Assessment/)** | [شرحها](https://siteq8.github.io/CIS-Kuwait-Assessment/about/)
<!-- /film-ar -->

1. أدخل بيانات الجهة: الاسم والقطاع والحجم والشخص المسؤول.
2. اختر مجموعة التطبيق الأقرب إلى جهتك، وهي للاسترشاد فقط لأن الأسئلة واحدة في المجموعات الثلاث.
3. أجب عن أسئلة كل ضابط: مطبق بالكامل، أو مطبق جزئيا، أو غير مطبق، أو لا ينطبق.
4. اقرأ النتائج، ثم صدرها مع ملاحظاتك إلى Excel أو اطبعها أو أرسل خلاصتها بالبريد.

</div>

1. Enter the entity: its name, sector and size, and the person in charge.
2. Choose the implementation group closest to it. The group is only a guide, because the questions are the same for all three.
3. Answer the questions of each control: fully in place, partly in place, not in place or does not apply.
4. Read the results, then export them to Excel with your notes, print them or email the summary.

## الضوابط | The controls

| # | Control | الضابط | Safeguards |
|---|---|---|---:|
| 1 | Inventory and Control of Enterprise Assets | جرد أصول المؤسسة ومراقبتها | 5 |
| 2 | Inventory and Control of Software Assets | جرد الأصول البرمجية ومراقبتها | 7 |
| 3 | Data Protection | حماية البيانات | 14 |
| 4 | Secure Configuration of Enterprise Assets and Software | التهيئة الآمنة للأصول والبرمجيات | 12 |
| 5 | Account Management | إدارة الحسابات | 6 |
| 6 | Access Control Management | إدارة التحكم في الوصول | 8 |
| 7 | Continuous Vulnerability Management | الإدارة المستمرة للثغرات | 7 |
| 8 | Audit Log Management | إدارة سجلات التدقيق | 12 |
| 9 | Email and Web Browser Protections | حماية البريد الإلكتروني ومتصفح الويب | 7 |
| 10 | Malware Defenses | الحماية من البرمجيات الخبيثة | 7 |
| 11 | Data Recovery | استعادة البيانات | 5 |
| 12 | Network Infrastructure Management | إدارة البنية التحتية للشبكة | 8 |
| 13 | Network Monitoring and Defense | مراقبة الشبكة والدفاع عنها | 11 |
| 14 | Security Awareness and Skills Training | التوعية الأمنية والتدريب على المهارات | 9 |
| 15 | Service Provider Management | إدارة مقدمي الخدمات | 7 |
| 16 | Application Software Security | أمن برمجيات التطبيقات | 14 |
| 17 | Incident Response Management | إدارة الاستجابة للحوادث | 9 |
| 18 | Penetration Testing | اختبار الاختراق | 5 |
| | Total | المجموع | 153 |

## النتيجة | The score

<div dir="rtl">

الإجابة «مطبق بالكامل» تساوي 100 و«مطبق جزئيا» تساوي 50 و«غير مطبق» تساوي صفرا، أما «لا ينطبق» فلا تدخل في الحساب، وتحسب النتيجة العامة من الضوابط التي أجيب عن أسئلتها كلها.

</div>

Fully in place counts 100, partly in place 50 and not in place 0. Answers of "does not apply" are left out. The overall score covers the controls whose questions are all answered.

| Score | Level | المستوى |
|---|---|---|
| 0 to 25% | Initial | أولي |
| 26 to 50% | Developing | قيد التطوير |
| 51 to 75% | Defined | محدد وموثق |
| 76 to 90% | Managed | مدار ومقيس |
| 91 to 100% | Optimized | في تحسين مستمر |

## الحدود | Limits

<div dir="rtl">

- لا تفحص الأداة أي نظام، فنتيجتها مبنية على إجابات من يعبئها.
- تبقى الإجابات في الصفحة وحدها وتزول حين تغلقها، فصدر النتائج قبل ذلك.
- يحتاج المخطط والتصدير إلى Excel إلى اتصال بالإنترنت لأن مكتبتيهما تحملان من موقعيهما.

</div>

- The tool checks no systems. The result is only as good as the answers.
- The answers live in the page and are gone when it is closed, so export them first.
- The chart and the Excel export need an internet connection, because their libraries load from their own sites.

## التشغيل على جهازك | Run it locally

```bash
git clone https://github.com/SiteQ8/CIS-Kuwait-Assessment.git
cd CIS-Kuwait-Assessment
python3 -m http.server --directory docs 8000
```

Then open http://localhost:8000. The user manual is in [Arabic](docs/user-manual-ar.md) and [English](docs/user-manual-en.md).

## المصادر | Sources

- [CIS Critical Security Controls](https://www.cisecurity.org/controls), the reference for the text of the controls
- The paper by Ali AlEnezi that the tool is built on: [رفع مستوى استعدادات الأمن السيبراني في الجهات الحكومية بدولة الكويت من خلال تطبيق ضوابط إطار مركز أمان الإنترنت (CIS)](https://www.researchgate.net/publication/384449388)
- [The Arabic worksheet of the CIS Controls v8.1.2](https://www.cisecurity.org/insights/white-papers/cis-controls-v8-1-2-worksheet-arabic), made by Ali AlEnezi with the support of CIS

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The questions rest on [my published paper](https://www.researchgate.net/publication/384449388) on applying the CIS Controls in government bodies in Kuwait. Chapter 18 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), is about government, and shows that Kuwait’s own basic controls are written to the first implementation group of the CIS Controls. When a new version comes out I go through these questions first, then the chapter.

CIS Kuwait Assessment is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## في كتابي

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

بنيت الأسئلة على [بحثي المنشور](https://www.researchgate.net/publication/384449388) عن تطبيق ضوابط CIS في الجهات الحكومية في الكويت، وهو ما يعرضه فصل الحوكمة في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/)، وإذا صدرت نسخة جديدة من الضوابط راجعت الأسئلة أولا ثم الفصل.

&rlm;CIS Kuwait Assessment من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## الرخصة | License

MIT. See [LICENSE](LICENSE).
