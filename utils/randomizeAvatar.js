export function randomizeAvatar(optionMap) {
  const nextAvatar = {};

  Object.entries(optionMap).forEach(([category, options]) => {
    const index = Math.floor(Math.random() * options.length);
    nextAvatar[category] = options[index].id;
  });

  return nextAvatar;
}
