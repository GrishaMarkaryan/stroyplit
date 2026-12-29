import Main from "./_components/main";
import { company } from "./_data/company";
import { contactLine, seo } from "./_lib/seo";

export const metadata = seo({
  title: `Тротуарная плитка, бордюры и блоки в Сергиевом Посаде от производителя — ${company.shortName}`,
  description: `Тротуарная плитка, бордюры и строительные блоки от производителя, цемент М500 в мешках. Производство работает с 2005 года, Сергиев Посад. ${contactLine}`,
  path: '/',
})

export default function Home() {
  return <Main />;
}
