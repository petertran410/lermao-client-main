/** Ghép nhiều tên class, bỏ qua giá trị rỗng. */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
