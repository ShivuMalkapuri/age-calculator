import { useState } from 'react';
import dayjs from 'dayjs';
import { calculateExactAge, calculateCumulativeStats, calculateNextBirthday } from '../utils/dateMath';
import { getZodiacSign } from '../utils/zodiac';

export function useAgeCalculator() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [calculatedData, setCalculatedData] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const calculate = (dateToCalculate = selectedDate) => {
    // Error handling: Empty date submitted
    if (!dateToCalculate) {
      setErrorMessage('Please select a valid birthdate before calculating.');
      setCalculatedData(null);
      return false;
    }

    const birth = dayjs(dateToCalculate);
    const today = dayjs();

    // Error handling: Invalid date format
    if (!birth.isValid()) {
      setErrorMessage('The selected date is invalid.');
      setCalculatedData(null);
      return false;
    }

    // Error handling: Future date submitted
    if (birth.isAfter(today, 'day')) {
      setErrorMessage('Birthdate cannot be in the future. Please pick today or a past date.');
      setCalculatedData(null);
      return false;
    }

    try {
      const exactAge = calculateExactAge(birth, today);
      const cumulativeStats = calculateCumulativeStats(birth, today);
      const nextBday = calculateNextBirthday(birth, today);
      const zodiac = getZodiacSign(birth);

      setErrorMessage('');
      setCalculatedData({
        birthDateFormatted: birth.format('MMMM D, YYYY'),
        exactAge,
        cumulativeStats,
        nextBday,
        zodiac,
      });
      return true;
    } catch (err) {
      setErrorMessage(err.message || 'An error occurred while calculating age.');
      setCalculatedData(null);
      return false;
    }
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    if (errorMessage) setErrorMessage('');
  };

  const handleReset = () => {
    setSelectedDate(null);
    setCalculatedData(null);
    setErrorMessage('');
  };

  return {
    selectedDate,
    calculatedData,
    errorMessage,
    handleDateChange,
    calculate,
    handleReset,
  };
}
