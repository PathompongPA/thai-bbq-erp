type ExtractDataArgs<T = unknown> = {
  data: T | T[];
};

export const extractData = async <T>(
  args: ExtractDataArgs<T>,
): Promise<T[]> => {
  const items = Array.isArray(args.data) ? args.data : [args.data];

  return items;
};
