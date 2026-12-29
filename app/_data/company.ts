// Единственное место, где хранятся контакты компании.
export const company = {
  name: 'ООО "СТРОЙПЛИТ"',
  shortName: 'Стройплит',
  site: 'https://stroyplit24.ru',
  city: 'г. Сергиев Посад',
  settlement: 'п. г. т. Скоропусковский',
  street: 'Производственная зона, 15/1',
  hours: 'Ежедневно с 9:00 до 18:00',
  // Те же часы в формате schema.org, для поисковиков
  openingHours: 'Mo-Su 09:00-18:00',
  // Первый номер основной: его набирает кнопка «Позвонить» на странице товара.
  phones: ['+7(496)552-21-80', '+7(903)661-06-54', '+7(906)774-65-55'],
  whatsapp: '79036610654',
  // Номер счётчика Яндекс Метрики. Пока пусто, счётчик не загружается.
  metrikaId: '',
}

export const mainPhone = company.phones[0]

export const phoneHref = (phone: string) => `tel:+${phone.replace(/\D/g, '')}`

export const whatsappHref = `https://wa.me/${company.whatsapp}`
