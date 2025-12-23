export function mapProgram(item) {
  return {
    id: item.id,
    name: item.name,
    logo: item.logo,
    rounds: item.roundSeats,

    scoreStat: item.score
      ? {
          lowest: item.score.min,
          highest: item.score.max,
          average: item.score.avg
        }
      : null,

    facultyName: item.faculty?.name ?? '',
    universityName: item.faculty?.university?.name ?? '',
    likes: item.likes
  };
}