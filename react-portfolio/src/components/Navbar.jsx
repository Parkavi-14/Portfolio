function Navbar() {
  return (
    <nav className="
      fixed
      w-full
      z-50
      bg-black/20
      backdrop-blur-md
    ">
      <div className="
        max-w-7xl
        mx-auto
        flex
        justify-between
        items-center
        px-6
        py-5
      ">
        <h1 className="
          text-3xl
          font-bold
          text-indigo-400
        ">
          Parkavi
        </h1>

        <ul className="
          flex
          gap-8
          text-sm
          font-semibold
        ">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;