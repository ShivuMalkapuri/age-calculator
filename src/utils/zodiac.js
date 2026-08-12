/**
 * Returns Zodiac Sign details based on birth date (dayjs object or Date).
 */
export function getZodiacSign(birthDate) {
  if (!birthDate) return null;
  
  const day = birthDate.date();
  const month = birthDate.month() + 1; // 1-indexed month (Jan = 1, Dec = 12)

  const signs = [
    { name: 'Capricorn', symbol: '♑', element: 'Earth', color: '#8c8c8c', start: [12, 22], end: [1, 19] },
    { name: 'Aquarius', symbol: '♒', element: 'Air', color: '#1890ff', start: [1, 20], end: [2, 18] },
    { name: 'Pisces', symbol: '♓', element: 'Water', color: '#13c2c2', start: [2, 19], end: [3, 20] },
    { name: 'Aries', symbol: '♈', element: 'Fire', color: '#ff4d4f', start: [3, 21], end: [4, 19] },
    { name: 'Taurus', symbol: '♉', element: 'Earth', color: '#52c41a', start: [4, 20], end: [5, 20] },
    { name: 'Gemini', symbol: '♊', element: 'Air', color: '#faad14', start: [5, 21], end: [6, 20] },
    { name: 'Cancer', symbol: '♋', element: 'Water', color: '#eb2f96', start: [6, 21], end: [7, 22] },
    { name: 'Leo', symbol: '♌', element: 'Fire', color: '#fa8c16', start: [7, 23], end: [8, 22] },
    { name: 'Virgo', symbol: '♍', element: 'Earth', color: '#a0d911', start: [8, 23], end: [9, 22] },
    { name: 'Libra', symbol: '♎', element: 'Air', color: '#722ed1', start: [9, 23], end: [10, 22] },
    { name: 'Scorpio', symbol: '♏', element: 'Water', color: '#2f54eb', start: [10, 23], end: [11, 21] },
    { name: 'Sagittarius', symbol: '♐', element: 'Fire', color: '#f5222d', start: [11, 22], end: [12, 21] }
  ];

  for (const sign of signs) {
    const [m1, d1] = sign.start;
    const [m2, d2] = sign.end;

    if (m1 === 12 && m2 === 1) {
      // Special wrap-around case for Capricorn (Dec 22 - Jan 19)
      if ((month === 12 && day >= d1) || (month === 1 && day <= d2)) {
        return sign;
      }
    } else {
      if ((month === m1 && day >= d1) || (month === m2 && day <= d2)) {
        return sign;
      }
    }
  }

  return signs[0]; // fallback
}
