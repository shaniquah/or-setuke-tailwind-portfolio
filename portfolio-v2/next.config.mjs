import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX({
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [
      {
        source: "/resume-download/FullStack_JS_Software_Dev_Intern_Resume.pdf",
        destination: "/resume/Otshepeng-Setuke-Resume.pdf",
        permanent: true,
      },
      {
        source: "/aboutme/:path*",
        destination: "/#about",
        permanent: false,
      },
    ];
  },
});
