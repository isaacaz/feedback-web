import { eachDayOfInterval, format } from "date-fns";
import { SchedulePlanning } from "../data/schema";

/* 
 [
  {
    endDate: new Date("2024-05-29T20:40:12.884Z"),
    state: true,
    startDate: new Date("2024-05-29T20:40:12.884Z"),
    schedules: [
      {
        idUser: "abcdeefgh",
        schedules: [
          {
            startTime: "08:30",
            endTime: "12:30",
          },
          {
            startTime: "15:00",
            endTime: "19:00",
          },
        ],
      },
    ],
    date: new Date("2024-05-29T20:40:12.884Z"),
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    id: "fSfH2o1QdpGToDAQa3tx",
  },
];

CONVER TO:

[
  {
      date: new Date("2024-05-29T20:40:12.884Z"),
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    id: "fSfH2o1QdpGToDAQa3tx",
    start: new Date(".... 08:30"),
    end: new Date(".... 12:30"),
  },
  {
    date: new Date("2024-05-29T20:40:12.884Z"),
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    id: "fSfH2o1QdpGToDAQa3tx",
    start: new Date(".... 15:00"),
    end: new Date(".... 19:00"),
  },
  }

]
*/
export function formatScheduleToEvents(data: SchedulePlanning[]) {
  const events: any[] = [];

  data.forEach((entry) => {
    const { startDate, endDate, schedules } = entry;

    const dates = eachDayOfInterval({ start: startDate, end: endDate });

    dates.forEach((date) => {
      schedules.forEach(({ idUser, schedules, }) => {
        schedules.forEach(({ startTime, endTime }) => {
          const start = new Date(`${format(date, 'yyyy-MM-dd')}T${startTime}`);
          const end = new Date(`${format(date, 'yyyy-MM-dd')}T${endTime}`);
          events.push({
            id: `${entry.id}-${idUser}-${format(date, 'yyyy-MM-dd')}-${startTime}`,
            title: `Horario de ${idUser}`,
            start,
            end,
          });
        });
      });
    });
  });

  return events;
}
const xd: SchedulePlanning[] = [
  {
    endDate: new Date("2024-05-29T20:40:12.884Z"),
    state: true,
    startDate: new Date("2024-05-29T20:40:12.884Z"),
    schedules: [
      {
        idUser: "abcdeefgh",
        schedules: [
          {
            startTime: "08:30",
            endTime: "12:30",
          },
          {
            startTime: "15:00",
            endTime: "19:00",
          },
        ],
      },
    ],
    date: new Date("2024-05-29T20:40:12.884Z"),
    idDepartment: "gufsZpuqsRFRWRNrzJqq",
    id: "fSfH2o1QdpGToDAQa3tx",
  },
];

/* const lol = xd.map(formatScheduleToEvents); */