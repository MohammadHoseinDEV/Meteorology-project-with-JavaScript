const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const getDay = (data) => {
  return DAYS[new Date(data * 1000).getDay()];
};

export default getDay;
