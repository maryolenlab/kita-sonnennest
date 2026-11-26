export function imagePath(filename: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}/images/${filename}`;
}
