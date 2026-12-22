<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="CIS Kuwait Assessment">
  </picture>
</p>
<!-- /logo -->

# CIS Kuwait Assessment

<div dir="rtl">

أسئلة قصيرة بالعربية والإنجليزية تعرف بها الجهة الحكومية في الكويت موقعها من ضوابط CIS الثمانية عشر في إصدارها 8.1، ففيها أربعة أسئلة لكل ضابط، ثم نسبة لكل ضابط وقائمة بما تبدأ به الجهة.

الأداة في المتصفح: [siteq8.github.io/CIS-Kuwait-Assessment](https://siteq8.github.io/CIS-Kuwait-Assessment/)

</div>

Short questions, in Arabic and English, that show a government entity in Kuwait where it stands on the 18 CIS Controls of version 8.1: four questions for each control, then a score for each and a list of what to start with.

Use it in the browser: [siteq8.github.io/CIS-Kuwait-Assessment](https://siteq8.github.io/CIS-Kuwait-Assessment/)

![The opening page, with the 18 controls and the number of safeguards in each](docs/about/shot-en.webp)

## الاستخدام | How to use it

<div dir="rtl">

1. أدخل بيانات الجهة: الاسم والقطاع والحجم والشخص المسؤول.
2. اختر مجموعة التطبيق الأقرب إلى جهتك، وهي للاسترشاد فقط لأن الأسئلة واحدة في المجموعات الثلاث.
3. أجب عن أسئلة كل ضابط: مطبق بالكامل، أو مطبق جزئيا، أو غير مطبق، أو لا ينطبق.
4. اقرأ النتائج، ثم صدرها إلى Excel أو اطبعها أو أرسل خلاصتها بالبريد.

</div>

1. Enter the entity: its name, sector and size, and the person in charge.
2. Choose the implementation group closest to it. The group is only a guide, because the questions are the same for all three.
3. Answer the questions of each control: fully in place, partly in place, not in place or does not apply.
4. Read the results, then export them to Excel, print them or email the summary.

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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CIS Kuwait Assessment is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Each control has four questions. When a new version of the CIS Controls comes out, going through them shows what should change in the parts of the book written for government entities. It adds:

- Starting with the inventory of devices and software, before any other control (chapter 4, Laws, Regulations, and Standards)
- Questions on each CIS Control that readers can put to their own organisation (chapter 5, Principles of Security Engineering and Risk)
- How the CIS Controls apply in Kuwaiti government entities, from the author’s paper (chapter 18, Government, Smart Cities and Digital Services)

The [About page](https://siteq8.github.io/CIS-Kuwait-Assessment/about/en/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أسئلة قصيرة بالعربية والإنجليزية تعرف بها الجهة الحكومية في الكويت موقعها من ضوابط CIS الثمانية عشر.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

لكل ضابط أربعة أسئلة، فإذا صدرت نسخة جديدة من ضوابط CIS أظهرت مراجعة هذه الأسئلة ما ينبغي أن يتغير في كلام الكتاب للجهات الحكومية.

- البدء بجرد الأجهزة والبرمجيات قبل أي ضابط آخر (الفصل 3، إدارة المخاطر)
- أسئلة بالعربية عن كل ضابط من ضوابط CIS يطرحها القارئ على جهته (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- تطبيق ضوابط CIS في الجهات الحكومية الكويتية كما عرضه البحث المنشور (الفصل 4، الحوكمة والسياسات والأطر والامتثال)

في [صفحة عن الأداة](https://siteq8.github.io/CIS-Kuwait-Assessment/about/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## الرخصة | License

MIT. See [LICENSE](LICENSE).
