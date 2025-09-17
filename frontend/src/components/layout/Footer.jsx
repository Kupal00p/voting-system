const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-navy text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center space-y-4">
          <img src="/logo.png" alt="DYCI Logo" className="w-16 h-16" />
          <div className="flex space-x-6">
            <a href="/#" className="text-white hover:text-golden-yellow transition-colors">
              Home
            </a>
            <a href="/#features" className="text-white hover:text-golden-yellow transition-colors">
              Features
            </a>
            <a href="/#about" className="text-white hover:text-golden-yellow transition-colors">
              About
            </a>
          </div>
          <p className="text-sm text-gray-300">
            © {currentYear} DYCI E.V.O.T.E. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;