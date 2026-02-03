export const formatDate = (dataString: string) => {
  const data = new Date(dataString);
  return data.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
