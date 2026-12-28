const CoinAmount = ({ children, className = "" }) => (
  <span className={`flex items-center gap-2 font-display leading-none ${className}`}>
    <img src="/art/coin.png" alt="" className="pixel h-6 w-6" />
    {children}
  </span>
);

export default CoinAmount;
