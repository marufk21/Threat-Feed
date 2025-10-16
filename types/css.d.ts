// Global type declarations for CSS files
declare module "*.css" {
  /**
   * CSS modules export an object with class names as keys and generated class names as values.
   * For global CSS files imported for side effects, this will be an empty object.
   */
  const classes: { [key: string]: string };
  export default classes;
}
