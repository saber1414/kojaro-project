export const getRandomList = (arr: any, random: any) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, random)
};