/* Formation model: expected values over a user-selected uninterrupted fight.
   Panel data comes from heroes/details.json. Direct damage, damage modifiers and
   conditional DEF are intentionally separated. No server or persistent storage. */
globalThis.simEngine = (() => {
  'use strict'
  // MuMu Skill.attrEff, indexed by skill ID. Each entry is
  // [parameter index, stat (STR/INT/CMD), knee, lower slope, cap, upper slope].
  // Optional piecewise integration is an estimate, not a confirmed server formula.
  const curves = {"2003":[[0,1,289.4,0.0035,339.4,0.0087]],"2005":[[1,1,289.4,0.0035,339.4,0.0139]],"2006":[[1,1,300,0.0033,350,0.01]],"2008":[[0,1,300,0.0033,350,0.0083]],"2010":[[2,1,300,0.0033,350,0.0139]],"2011":[[0,2,300,0.0033,350,0.0091]],"2013":[[0,2,300,0.0033,350,0.01086]],"2015":[[0,2,300,0.0033,350,0.0152],[1,2,300,0.0033,350,0.0152]],"2016":[[0,2,295,0.0034,345,0.0129]],"2017":[[0,2,295,0.0034,345,0.0122]],"2020":[[0,2,295,0.0034,345,0.0149],[2,2,295,0.0034,345,0.0152]],"2021":[[0,2,242.5,0.0041,292.5,0.015]],"2023":[[1,2,242.5,0.0041,292.5,0.0208]],"2025":[[0,2,242.5,0.0041,292.5,0.0148],[1,2,242.5,0.0041,292.5,0.0119]],"2026":[[0,2,293.5,0.0034,343.5,0.0187]],"2027":[[0,2,293.5,0.0034,343.5,0.0155]],"2030":[[1,2,293.5,0.0034,343.5,0.0148],[2,2,293.5,0.0034,343.5,0.0182]],"2031":[[0,3,300,0.0033,350,0.0077]],"2032":[[0,3,300,0.0033,350,0.0177],[1,3,300,0.0033,350,0.007]],"2035":[[1,3,300,0.0033,350,0.0145],[2,3,300,0.0033,350,0.0136]],"2036":[[2,1,290.2,0.0034,340.2,0.0071]],"2037":[[0,1,290.2,0.0034,340.2,0.0086]],"2040":[[2,1,290.2,0.0034,340.2,0.0136]],"2041":[[1,1,288.9,0.0035,338.9,0.0112]],"2042":[[1,1,288.9,0.0035,338.9,0.008]],"2043":[[0,1,288.9,0.0035,338.9,0.0082]],"2045":[[0,1,288.9,0.0035,338.9,0.0343],[6,1,289,0.0035,339,0.0145]],"2048":[[0,1,293.5,0.0034,343.5,0.0142],[1,1,293.5,0.0034,343.5,0.009]],"2050":[[1,1,293.5,0.0034,343.5,0.0148],[2,1,293.5,0.0034,343.5,0.0139]],"2051":[[0,2,258.8,0.0039,308.8,0.0052]],"2052":[[0,2,258.8,0.0039,308.8,0.0208]],"2053":[[0,2,258.8,0.0039,308.8,0.0052]],"2055":[[0,2,258.5,0.0039,308.8,0.0306],[2,2,258.5,0.0039,308.8,0.0119]],"2056":[[2,2,293.5,0.0034,343.5,0.0093]],"2057":[[1,2,293.5,0.0034,343.5,0.0093]],"2058":[[0,2,293.5,0.0034,343.5,0.0109]],"2060":[[1,2,293.5,0.0034,343.5,0.0148],[2,2,293.5,0.0034,343.5,0.0152]],"2061":[[0,3,297.8,0.0034,347.8,0.0084]],"2062":[[0,3,297.8,0.0034,347.8,0.0088]],"2065":[[1,3,297.8,0.0034,347.8,0.0162],[3,3,297.8,0.0034,347.8,0.0153]],"2066":[[0,1,259.3,0.0039,309.3,0.0053]],"2068":[[0,1,259.3,0.0039,309.3,0.033]],"2070":[[0,1,259.3,0.0039,309.3,0.0138],[2,1,259.3,0.0039,309.3,0.0147]],"2076":[[0,1,246.4,0.0041,296.4,0.0118]],"2077":[[0,1,246.4,0.0041,296.4,0.0085]],"2080":[[0,1,246.4,0.0041,296.4,0.0131],[2,1,246.4,0.0041,296.4,0.0102]],"2081":[[0,3,290.5,0.0034,340.5,0.0062]],"2082":[[0,3,290.5,0.0034,340.5,0.0062]],"2083":[[0,3,290.5,0.0034,340.5,0.009]],"2085":[[0,3,290.5,0.0034,340.5,0.0136],[1,3,290.5,0.0034,340.5,0.0145]],"2091":[[0,1,288.1,0.0035,338.1,0.0106]],"2092":[[0,1,288.1,0.0035,338.1,0.0117]],"2095":[[0,1,288.1,0.0035,338.1,0.0243],[10,1,288.1,0.0035,338.1,0.0136]],"2106":[[0,2,291.5,0.0034,341.5,0.0112]],"2110":[[2,2,291.5,0.0034,341.5,0.0136],[3,2,291.5,0.0034,341.5,0.0145]],"2111":[[0,1,230,0.0043,280,0.0061]],"2112":[[0,1,230,0.0043,280,0.0231]],"2116":[[0,2,259.8,0.0038,309.8,0.0086]],"2118":[[1,2,259.8,0.0038,309.8,0.0208]],"2120":[[0,2,259.8,0.0038,309.8,0.0149],[2,2,259.8,0.0038,309.8,0.0119]],"2121":[[0,1,291.3,0.0034,341.3,0.0071]],"2122":[[1,1,291.3,0.0034,341.3,0.0071]],"2123":[[0,1,291.3,0.0034,341.3,0.0095]],"2125":[[2,1,291.3,0.0034,341.3,0.0139],[3,1,291.3,0.0034,341.3,0.0166]],"2136":[[0,2,291.5,0.0034,341.5,0.0121]],"2137":[[0,2,291.5,0.0034,341.5,0.0096]],"2140":[[0,2,291.5,0.0034,341.5,0.0136],[2,2,291.5,0.0034,341.5,0.0145]],"2146":[[2,2,292.1,0.0034,342.1,0.0074]],"2147":[[0,2,292.1,0.0034,342.1,0.0147]],"2150":[[4,2,292.1,0.0034,342.1,0.0163]],"2157":[[1,2,290.8,0.0034,340.8,0.0029]],"2158":[[0,2,290.8,0.0034,340.8,0.0122]],"2160":[[0,2,290.8,0.0034,340.8,0.0149],[1,2,290.8,0.0034,340.8,0.0166]],"2161":[[0,2,257.9,0.0039,307.9,0.0067]],"2163":[[0,2,257.9,0.0039,307.9,0.0208]],"2165":[[0,2,257.9,0.0039,307.9,0.0149],[3,2,257.9,0.0039,307.9,0.0119]],"2166":[[2,2,291.5,0.0034,341.5,0.0195]],"2167":[[1,2,291.5,0.0034,341.5,0.009]],"2170":[[1,2,291.5,0.0033,341.5,0.0148],[4,2,291.5,0.0034,341.5,0.0139]],"2171":[[0,2,293.5,0.0034,343.5,0.0138]],"2173":[[0,2,293.5,0.0034,343.5,0.0228]],"2175":[[1,2,293.5,0.0034,343.5,0.0148],[3,2,293.5,0.0034,343.5,0.0365]],"2176":[[0,3,247.7,0.004,297.7,0.0095]],"2177":[[0,3,247.7,0.004,297.7,0.0077]],"2180":[[0,3,247.7,0.004,297.7,0.0157],[1,3,247.7,0.004,297.7,0.0122]],"2181":[[2,3,250.3,0.004,300.3,0.0079]],"2182":[[0,3,250.3,0.004,300.3,0.007]],"2183":[[0,3,250.3,0.004,300.3,0.0079]],"2185":[[0,3,250.3,0.004,300.3,0.0122],[4,3,250.3,0.004,300.3,0.0157]],"2191":[[0,2,251.9,0.0043,301.9,0.0067]],"2193":[[0,2,251.9,0.0043,301.9,0.0208]],"2195":[[1,2,251.9,0.0043,301.9,0.0149],[2,2,251.9,0.0043,301.9,0.0119]],"2221":[[0,2,291.7,0.0034,341.7,0.0165]],"2225":[[1,2,291.7,0.0006,341.7,0.0153],[7,2,291.7,0.0034,341.7,0.0136]],"2226":[[2,2,283,0.0035,333,0.0158]],"2228":[[0,2,283,0.0035,333,0.0143]],"2230":[[0,2,283,0.0035,333,0.0148],[1,2,283,0.0035,333,0.0152]],"2231":[[2,2,287.5,0.0035,337.5,0.0074]],"2232":[[0,2,287.5,0.0035,337.5,0.0074]],"2233":[[3,2,287.5,0.0033,337.5,0.0108]],"2235":[[0,2,287.5,0.0035,337.5,0.0163],[2,2,287.5,0.0033,337.5,0.0152]],"2236":[[0,2,178.9,0.0056,228.9,0.0081]],"2238":[[0,2,178.9,0.0056,228.9,0.015]],"2240":[[0,2,178.9,0.0056,228.9,0.0389]],"2241":[[0,3,249.5,0.004,299.5,0.0184]],"2243":[[1,3,249.5,0.004,299.5,0.0039]],"2245":[[0,3,249.5,0.004,299.5,0.0157],[1,3,249.5,0.004,299.5,0.0122]],"2246":[[0,3,247.7,0.004,297.7,0.0095]],"2247":[[1,3,247.7,0.004,297.7,0.0019]],"2248":[[0,3,247.7,0.004,297.7,0.0051]],"2250":[[0,3,247.7,0.004,297.7,0.0122],[3,3,247.7,0.004,297.7,0.0157]],"2251":[[2,2,245.7,0.0041,295.7,0.0056]],"2252":[[1,2,243.4,0.0041,293.4,0.0208]],"2255":[[2,2,245.7,0.0041,295.7,0.0119]],"2256":[[0,3,241.5,0.0041,291.5,0.0099]],"2258":[[1,3,241.5,0.0041,291.5,0.015]],"2261":[[2,1,258.1,0.0039,308.1,0.0066]],"2262":[[0,1,258.1,0.0039,308.1,0.0113]],"2265":[[1,1,258.1,0.0039,308.1,0.0147],[2,1,258.1,0.0039,308.1,0.0175]],"2271":[[0,1,174.6,0.0057,224.6,0.0076]],"2272":[[0,1,174.6,0.0057,224.6,0.0216]],"2275":[[0,1,174.6,0.0057,224.6,0.0216],[3,1,174.6,0.0057,224.6,0.0332]],"2276":[[0,3,180.9,0.0056,230.9,0.0062]],"2278":[[0,3,180.9,0.0056,230.9,0.0416]],"2280":[[1,3,180.9,0.0056,230.9,0.0352],[2,3,180.9,0.0056,230.9,0.0387]],"2281":[[2,1,179.7,0.0056,229.7,0.0117]],"2282":[[0,1,179.7,0.0056,229.7,0.015]],"2285":[[1,1,179.7,0.0056,229.7,0.0332],[2,1,179.7,0.0056,229.7,0.0389]],"2286":[[0,1,253.9,0.0039,293.9,0.0103]],"2288":[[0,1,253.9,0.0039,293.9,0.0113]],"2290":[[0,1,253.9,0.0039,293.9,0.0113],[2,1,253.9,0.0039,293.9,0.0138]],"2291":[[0,2,250.3,0.0042,300.3,0.0052]],"2292":[[0,2,250.3,0.0042,300.3,0.0052]],"2293":[[0,2,250.3,0.0042,300.3,0.0208]],"2295":[[0,2,250.3,0.0042,300.3,0.0149],[1,2,250.3,0.0042,300.3,0.0119]],"2296":[[0,2,160.5,0.0062,210.5,0.006]],"2297":[[0,2,160.5,0.0062,210.5,0.0416]],"2300":[[0,2,160.5,0.0062,210.5,0.0352],[1,2,160.5,0.0062,210.5,0.0386]],"2306":[[2,3,180.2,0.0055,230.2,0.0056]],"2308":[[0,3,180.2,0.0055,230.2,0.0259]],"2310":[[0,3,180.2,0.0055,230.2,0.0332],[1,3,180.2,0.0055,230.2,0.0389]],"2311":[[0,1,177.6,0.0056,227.6,0.0077]],"2313":[[0,1,177.6,0.0056,227.6,0.0416]],"2315":[[0,1,177.6,0.0056,227.6,0.0416],[1,1,177.6,0.0056,227.6,0.0352]],"2321":[[0,1,254.3,0.0039,304.3,0.0076]],"2323":[[1,1,254.3,0.0039,304.3,0.0113]],"2325":[[1,1,254.3,0.0039,304.3,0.0138],[2,1,254.3,0.0039,304.3,0.0147]],"2331":[[0,2,174.6,0.0056,224.6,0.0097]],"2332":[[0,2,174.6,0.0056,224.6,0.0533]],"2335":[[1,2,174.6,0.0056,224.6,0.0382],[2,2,174.6,0.0056,224.6,0.0278]],"2336":[[2,1,257.9,0.0039,307.9,0.0074]],"2337":[[0,1,257.9,0.0039,307.9,0.0085]],"2340":[[1,1,257.9,0.0039,307.9,0.0154],[2,1,257.9,0.0039,307.9,0.0157]],"2347":[[0,1,253.4,0.0039,303.4,0.0076]],"2348":[[0,1,253.4,0.0039,303.4,0.0052]],"2350":[[0,1,253.4,0.0039,303.4,0.0122],[1,1,253.4,0.0039,303.4,0.0157]],"2351":[[0,1,174.3,0.0057,224.3,0.0117]],"2353":[[1,1,174.3,0.0057,224.3,0.0292]],"2355":[[1,1,174.3,0.0057,224.3,0.0332],[4,1,174.3,0.0057,224.3,0.0389]],"2356":[[2,2,243.4,0.0041,293.4,0.0124]],"2358":[[0,2,243.4,0.0041,293.4,0.0038]],"2360":[[0,2,243.4,0.0041,293.4,0.0149],[2,2,243.4,0.0041,293.4,0.0119]],"2361":[[2,2,257,0.0039,307,0.0078]],"2362":[[0,2,257,0.0039,307,0.0208]],"2365":[[0,2,257,0.0039,307,0.0149],[1,2,257,0.0039,307,0.0119]],"2366":[[0,1,252,0.004,302,0.0053]],"2368":[[0,1,252,0.004,302,0.0126]],"2370":[[1,1,252,0.004,302,0.0147],[2,1,252,0.004,302,0.0138]],"2371":[[2,1,251.9,0.004,301.9,0.0095]],"2372":[[0,1,251.9,0.004,301.9,0.0076]],"2375":[[0,1,253.4,0.0039,303.4,0.0122],[1,1,253.4,0.0039,303.4,0.0157]],"2376":[[0,3,182.4,0.0055,232.4,0.0083]],"2378":[[0,3,182.4,0.0055,232.4,0.0416]],"2380":[[0,3,182.4,0.0055,232.4,0.0387],[2,3,182.4,0.0055,232.4,0.0352]],"2381":[[0,2,169.4,0.0059,219.4,0.006]],"2383":[[0,2,169.4,0.0059,219.4,0.0416]],"2385":[[0,2,169.4,0.0059,219.4,0.0352],[1,2,169.4,0.0059,219.4,0.0387]],"2386":[[2,2,173.4,0.0058,223.4,0.0097]],"2388":[[0,2,173.4,0.0058,223.4,0.0533]],"2390":[[0,2,173.4,0.0058,223.4,0.0382],[1,2,173.4,0.0058,223.4,0.0278]],"2391":[[0,2,177.6,0.0056,227.6,0.0091]],"2393":[[0,2,177.6,0.0056,227.6,0.0533]],"2395":[[0,2,177.6,0.0056,227.6,0.0382],[1,2,177.6,0.0056,227.6,0.0278]],"2397":[[0,1,277.6,0.0036,327.6,0.0083]],"2398":[[0,1,277.6,0.0036,327.6,0.013],[1,1,277.6,0.0036,327.6,0.013]],"2400":[[0,1,277.6,0.0036,327.6,0.0139],[1,1,277.6,0.0036,327.6,0.0208]],"2401":[[0,1,252,0.004,302,0.0064]],"2402":[[0,1,252,0.004,302,0.0095]],"2403":[[0,1,252,0.004,302,0.0064]],"2405":[[0,1,252,0.004,302,0.0122],[3,1,252,0.004,302,0.0157]],"2406":[[0,2,246.5,0.0041,296.5,0.0064]],"2407":[[0,2,246.5,0.0041,296.5,0.0127]],"2410":[[0,2,246.5,0.0041,296.5,0.0122],[3,2,246.5,0.0041,296.5,0.0157]],"2411":[[0,1,250.5,0.004,300.5,0.011]],"2412":[[0,1,250.5,0.004,300.5,0.0076]],"2415":[[0,1,250.5,0.004,300.5,0.0122],[1,1,250.5,0.004,300.5,0.0196]],"2416":[[0,2,248.5,0.004,298.5,0.0063]],"2417":[[0,2,248.5,0.004,298.5,0.0107]],"2418":[[0,2,248.5,0.004,298.5,0.0208]],"2420":[[0,2,248.5,0.004,298.5,0.0149],[1,2,248.5,0.004,298.5,0.0119]],"2421":[[0,2,246.5,0.0041,296.5,0.0059]],"2422":[[0,2,246.5,0.0041,296.5,0.0208]],"2425":[[0,2,246.5,0.0041,296.5,0.0149],[1,2,246.5,0.0041,296.5,0.0119]],"2426":[[0,1,282.7,0.0035,332.7,0.013]],"2427":[[0,1,282.7,0.0035,332.7,0.0104]],"2430":[[3,1,282.7,0.0035,232.7,0.0139],[7,1,282.7,0.0035,232.7,0.0166]],"2431":[[2,1,249.4,0.004,299.4,0.007]],"2433":[[0,1,249.4,0.004,299.4,0.0115]],"2435":[[0,1,249.4,0.0041,299.4,0.0147],[1,1,249.4,0.0041,299.4,0.0138]],"2436":[[2,1,176.8,0.0057,226.8,0.0077]],"2438":[[0,2,176.8,0.0057,226.8,0.0533]],"2440":[[0,1,176.8,0.0057,226.8,0.0278],[1,1,176.8,0.0057,226.8,0.0382]],"2441":[[0,2,173.5,0.0058,223.5,0.0103]],"2443":[[0,2,173.5,0.0058,223.5,0.0533]],"2445":[[0,2,173.5,0.0058,223.5,0.0278],[1,2,173.5,0.0058,223.5,0.0382]],"2446":[[2,2,293.7,0.0034,343.7,0.0127]],"2447":[[0,2,293.7,0.0034,343.7,0.0104]],"2450":[[0,2,293.7,0.0034,343.7,0.0148],[1,2,293.7,0.0034,343.7,0.0139]],"2456":[[0,2,292.6,0.0034,342.6,0.0151]],"2458":[[0,2,292.6,0.0034,342.6,0.0152]],"2460":[[0,2,292.6,0.0034,342.6,0.0149],[1,2,292.6,0.0034,342.6,0.0182]],"2462":[[0,3,295.1,0.0034,345.1,0.01],[1,3,295.1,0.0034,345.1,0.0139]],"2465":[[0,3,295.1,0.0034,345.1,0.0136],[1,3,295.1,0.0034,345.1,0.0195]],"2471":[[0,1,295.3,0.0034,345.3,0.0083]],"2473":[[0,1,295.3,0.0034,345.3,0.0208]],"2475":[[0,1,295.3,0.0034,345.3,0.0148],[2,1,295.3,0.0034,345.3,0.0208]],"2476":[[2,2,294.3,0.0034,344.3,0.0112]],"2477":[[0,2,294.3,0.0034,344.3,0.0117]],"2480":[[1,2,294.3,0.0034,344.3,0.002]],"2482":[[0,1,294.1,0.0034,344.1,0.013]],"2483":[[0,1,294.1,0.0034,344.1,0.0126]],"2485":[[2,1,294.1,0.0034,344.1,0.0233],[4,1,294.1,0.0034,344.1,0.0166]]}
  // Attribute bindings nested under actEff2 (triggered effects).
  for(const [id,extra] of Object.entries({"2001":[[1,1,289.4,0.0035,339.4,0.0121]],"2051":[[2,2,208,0.005,258,0.0006]],"2061":[[1,3,297.8,0.0034,347.8,0.0084]],"2106":[[1,2,291.5,0.0034,341.5,0.0082]],"2221":[[3,2,291.7,0.0034,341.7,0.01]],"2231":[[4,2,287.5,0.0035,337.5,0.0074]]}))
    curves[id]=[...(curves[id]||[]),...extra]
  const cap = (v, min, max, fallback = 0) => Number.isFinite(+v) ? Math.min(max, Math.max(min, +v)) : fallback
  const pct = x => x / 100
  const chance = x => cap(pct(x), 0, 1)
  const sum = (a,f) => a.reduce((n,o) => n+f(o),0)
  const round = n => Math.round(n*1e6)/1e6
  const area = new Set([1008,1012,1030,1034,1037,1046,1047,1051,1057,1058,1060,1069,1070,1076,2002,2006,2011,2023,2027,2029])
  // Only unconditional self-troop DEF. All other effects require an explicit condition below.
  const passive = {
    1001:[30],1002:[30,42],1003:[41],1004:[20,42],1005:[41],1006:[20,42],
    1007:[20],1010:[31],1011:[42],1012:[42],1014:[20],1016:[20],1017:[30,41],
    1019:[40],1022:[43],1023:[20],1024:[42],1025:[30,42],1028:[42],1032:[41],
    1033:[30],1034:[21],1035:[30,43],1036:[20,41],1039:[30],1040:[30],
    1046:[30],1047:[33,42],1048:[30,40],1049:[41],1051:[42],1057:[30,42],
    1058:[41],1060:[20],1062:[30],1063:[41],1064:[20],1065:[20,40],1066:[20,40],
    1067:[30],1068:[20,41],1069:[41],1070:[41],1071:[20],1072:[30,41],
    1073:[],1074:[30],1075:[30,42],1076:[20],1077:[20],2001:[20],
    2002:[42],2004:[20],2005:[30,42],2006:[20,42],2007:[30],2008:[30],2009:[20,41],
    2011:[20,41],2016:[30,40],2020:[20,42],2021:[20],2023:[20],2024:[30],
    2025:[30,41],2027:[30],2028:[30,41],2030:[30]
  }
  const panel = (hero,s,slot,scale) => {
    const required = [1,15,25,1,1,1][slot-1]
    const level = hero.lv < required ? 0 : slot>4 ? +(hero.book>=(slot===6?3:5)) : slot===4
      ? Math.trunc(cap(hero.book,-1,5,-1))+1 : Math.trunc(cap(hero.skills[slot-1],0,10))
    const base = (s?.params||[]).map(([,table,,,rank,extra]) =>
      level ? round((table[level-1] ?? table[0] ?? 0) + (rank && hero.star >= rank ? extra : 0)) : 0)
    const values = base.slice()
    if (scale && level) for (const [i,key,knee,lo,top,hi] of curves[s?.id]||[]) {
      const stat=hero.stats?.[['','str','int','cmd'][key]]
      if (Number.isFinite(stat) && i < values.length)
        values[i]=round(base[i]*(Math.min(knee,stat)*lo + Math.max(0,Math.min(top,stat)-knee)*hi))
    }
    return {slot,level,values,base,included:false,indices:[]}
  }
  // Relative kill-per-action fits on PvP records, not raw server damage.
  // N = troops at the start of the second. D is a *bonus* in percentage points.
  const fit = {
    basic: [0.382, 1.752, 0.317, 0.432, 1.082, 2.449],
    skill: [0.500, 1.450, 0.429, 0.613, 0.288, 2.080]
  }
  function response(n, def, kind, edge=0) {
    if(n<=0)return 0
    const [a,b,aMin,aMax,bMin,bMax]=fit[kind]
    // Vary one set of fitted parameters along a fixed troop path. The
    // corner cases bound sensitivity, not the distribution of game hits.
    const power=edge===0?a:(n>=15000)===(edge>0)?aMax:aMin
    const resistance=edge===0?b:edge>0?bMin:bMax
    return Math.pow(n/15000,power)/Math.pow(1+Math.max(0,def)/100,resistance)
  }
  // Relative to standard tier-3 cavalry. Keep panel assumptions separate
  // from buff percentages. No universal rock-paper-scissors multiplier.
  function matchup(own,enemy,ownKind,enemyKind,panels=true){
    const resistance=p=>panels?(7.2/p[1])*(1.452/p[2]):1
    const ranged=own[4]>0, enemyRanged=enemy[4]>0
    const armorOut=enemyKind===13&&ranged ? .7 : 1
    const armorIn=ownKind===13&&enemyRanged ? .7 : 1
    return {ranged,enemyRanged,armorOut,armorIn,
      outgoing:resistance(enemy)*armorOut,
      incoming:resistance(own)*(panels?enemy[0]/16.2:1)*armorIn}
  }
  function run(team, opts={}, details={}, roll=null) {
    // With no roll callback this is the analytic expectation. A roll returns
    // zero or one, including deterministic results at 0% and 100%.
    const proc=roll ? x=>{const p=chance(x);return p===0||p===1?p:roll(p)} : chance
    const seconds = Math.round(cap(opts.seconds,1,1800,30))
    const interval = cap(opts.interval,1,60,3)
    // An ongoing battle can start for this squad in the middle of a cycle.
    const opening=cap(opts.opening,0,12)||interval
    const targets = Math.floor(cap(opts.targets,1,5,1))
    const front = Math.floor(cap(opts.nearby,0,5,targets))
    const hit = opts.hit !== false
    const stacks = Math.floor(cap(opts.stacks,0,50))
    const scale = cap(opts.scale,0,1e8,1)
    const period = cap(opts.basicInterval,0.1,10,1)
    // The UI supplies baseline basic DPS. Convert it back to a per-hit value.
    const basic = opts.normal===false ? 0 : cap(opts.basic,0,1e8,10*scale/period)*period
    const rounds = opts.normal===false ? 0 : Math.floor(seconds/period+1e-9)
    const swings = rounds*team.length
    const beacon=!!opts.beacon
    const beaconSkill=id=>id===2029?!beacon:(id===2030||id===1033)&&beacon
    const attack = 1+pct(cap(opts.attackPct,-100,1e5))
    const targetInt=cap(opts.targetInt,0,9999,150)
    const targetStr=cap(opts.targetStr,0,9999,150)
    const speed = cap(opts.speedDiff,0,1e5)
    const ranged=opts.duel?.ranged??(opts.unit==='弓'||opts.unit==='bow')
    const ride=opts.unit==='騎'||opts.unit==='ride'
    const notes=[], effects=[]
    const note=(zh,en)=>notes.push({zh,en})
    const rows=team.map((hero,i)=>{
      const id=+hero.id
      const skills=[1,2,3,4].map(slot=>panel(hero,details[id]?.find(s=>+s.slot===slot),slot,opts.attributeScale))
      for (const k of [5,6]) {
        const extra=details[id]?.find(s=>+s.slot===k)
        if(extra) skills[k-1]=panel(hero,extra,k,false)
      }
      const unavailable=!skills[0].values.length
      const casts=unavailable ? 0 : Math.max(0,1+Math.floor((seconds-opening-i*interval)/(3*interval)+1e-9))
      return {id,skills,casts,unavailable,coefficient:0,defPct:0,conditionalDefPct:0,basicDps:0,skillDps:0,dps:0}
    })
    const peak = field => Math.max(0,...team.map(h=>+h.stats?.[field]||0))
    const ranked = field => team.findIndex(h=>h.stats?.[field]===peak(field))
    const highInt=ranked('int'), highStr=ranked('str'), highCmd=ranked('cmd')
    const cmd=sum(team,h=>h.stats?.cmd||0)
    const index=id=>rows.findIndex(r=>r.id===id)
    const v=(i,s,j=0)=>{
      const skill=rows[i]?.skills[s-1]
      if (!skill?.level || skill.values[j]===undefined) return 0
      skill.included=true
      if (!skill.indices.includes(j)) skill.indices.push(j)
      return skill.values[j]
    }
    const val=(id,s,j=0)=>v(index(id),s,j)
    // Keep attacks in their actual time bins, including recasts, poison
    // and deferred hits. Only the aggregate at each second needs scaling.
    const vector=()=>new Float64Array(seconds+1)
    const bins=rows.map(()=>({normal:vector(),skill:vector(),casts:vector(),crit:vector(),heals:vector(),lowHp:vector()}))
    const foe=cap(opts.enemyDef,0,1000)
    // Preserve raw coefficients. Track only the difference from giving every
    // target the primary DEF. This ratio is independent of troop strength.
    const side=[]
    for(let j=1;j<targets;j++){
      const d=opts['def'+(j+1)]
      if(!(d>=0)||d===foe)continue
      const ratio=k=>[-1,0,1].map(edge=>response(15000,d,k,edge)/response(15000,foe,k,edge)-1)
      side.push({j,basic:ratio('basic'),skill:ratio('skill')})
    }
    const deltas=()=>[vector(),vector(),vector()]
    if(side.length)for(const bin of bins){
      bin.sideSkill=deltas()
      bin.sideBasic=deltas()
      bin.sideCrit=vector()
    }
    function splash(bin,t,kind,hits,each,critical=0){
      for(const d of side){
        if(d.j>=hits)continue
        const v=typeof each==='function'?each(d.j):each
        const delta=kind==='basic'?bin.sideBasic:bin.sideSkill
        for(let k=0;k<3;k++)delta[k][t]+=v*d[kind][k]
        if(critical)bin.sideCrit[t]+=v*critical*d.skill[1]
      }
    }
    const tick=t=>Math.min(seconds,Math.max(1,Math.ceil(t-1e-9)))
    const duel=opts.duel||{incoming:1,outgoing:1,enemyRanged:false}
    const auto=opts.autoSupport!==false
    const canHeal=auto&&!opts.byCount
    const teamDefs=()=>sum(rows,r=>r.defPct)+cap(opts.defense,0,1e5)
    const lowHP=(id,slot,troops,start)=>troops*100<start*val(id,slot,1)
    const levy=cap(opts.aidScale,0,1000,1)
    const healBoost=1+Math.floor(cmd/(val(1007,3)||Infinity))*pct(val(1007,3,1))
    const emit=(i,slot,zh,en,value,kind='bonus',conditional=false,unit='%')=>{
      if (value) effects.push({id:rows[i].id,slot,zh,en,value:round(value),kind,conditional,unit})
    }
    const nHits=i=>{
      const id=rows[i].id
      if(id===1002||id===1009) return Math.min(targets,v(i,1,id===1002?4:3))
      return area.has(id)?Math.min(targets,v(i,1,1)+(id===1051?v(i,4,1):0)):1
    }
    const totalCasts=sum(rows,r=>r.casts)
    const times=i=>Array.from({length:rows[i].casts},(_,j)=>round(opening+(i+3*j)*interval))
    // A timed modifier starts after its own cast and covers the end tick.
    const active=(id,t,duration)=>{
      const i=index(id)
      if (i<0||!rows[i].casts||duration<=0) return false
      const first=opening+i*interval
      const k=Math.ceil((t-first)/(3*interval)-1e-9)-1
      return k>=0 && t-(first+k*3*interval)<=duration+1e-9
    }
    const after=(id,t,s,p)=>active(id,t,val(id,s,p))
    const chain=index(1032), sun=index(1047)
    const mainCrit=highInt===0 ? chance(val(1032,2)) : 0
    const critBonus=mainCrit ? (cap(opts.critBonus,0,500)||val(1032,2,1)) : 0
    const pang=chain<0 ? null : {
      slot:chain,leadInt:team[0].stats.int,topInt:peak('int'),top:highInt,
      level:rows[chain].skills[1].level,rate:round(mainCrit*100),bonus:critBonus,
      eligible:highInt===0,dps:0,delay:Math.round(cap(opts.chainDelay,1,6,3)),followUps:0
    }
    const events=[]
    if(chain>=0 && rows[chain].skills[1].level){
      if (mainCrit) emit(chain,2,'主將主動技暴擊率','Lead active crit chance',100*mainCrit)
      else note('主將智力未居首，龐統的泣麟悲鳳未生效。','Pang Tong’s critical hit bonus requires the leader to have the highest INT.')

    }
    // TW skill 2157 / norEff2[2], effect 2064. The field is present, but
    // its effective scale and NPC target filter are not shown in the UI.
    const npcTest=!!(opts.pangNpc&&opts.wild&&pang?.level)
    if(npcTest)emit(chain,2,'試算 · 智力最高者對野怪技能增傷','Test · top INT vs monsters',100,'bonus',true)
    if(pang) note(opts.chain?'鐵索達標時間為假設，二段按觸發時的增傷計算。':'未設定鐵索達標，僅計首段。',opts.chain?'Chain timing is assumed. Follow-ups use modifiers at trigger time.':'Chain threshold is off. Only the initial hit is counted.')
    if(sun>=0 && rows[sun].casts){
      emit(sun,1,'友將技能增傷（依命中數）','Other generals’ skill bonus per cast',nHits(sun)*v(sun,1,4),'bonus',true)
      emit(sun,3,'易傷機率','Vulnerability chance',v(sun,3),'bonus',true)
    }
    if(index(1033)>=0)note('徐庶選擇隨機敵將，這裡以設定的敵方智力試算。','Xu Shu selects a random foe. This model substitutes the configured enemy INT.')
    if(opts.attributeScale)note('屬性曲線以分段斜率估算至表列上限，實際套用方式待驗證。','Attribute curves use piecewise slopes capped at the last breakpoint. The server formula is unconfirmed.')
    if(rows.some(r=>r.unavailable)) note('有武將缺少數值，未計其技能。','Missing skill data. Those skills are excluded.')

    const commanders = rows.map((r,i)=>i).filter(i=>rows[i].id!==1071)
    const jiangAlly = commanders.sort((a,b)=>team[b].stats.int-team[a].stats.int)[0]
    // DEF is a subtotal of displayed skill percentages. Never add shields or
    // reductions into it. Conditional subtotal adds modeled triggers, not uptime.
    for (const [i,row] of rows.entries()) {
      const {id,casts}=row
      const x=(slot,j=0)=>v(i,slot,j)
      const def=(slot,j,stacks=1,zh='常駐防禦',en='Passive DEF',conditional=true)=>{
        if (!stacks) return
        const amount=x(slot,j)*stacks
        if (!amount) return
        row[conditional?'conditionalDefPct':'defPct']+=amount
        const suffix=stacks!==1?' × '+round(stacks):''
        emit(i,slot,zh+suffix,en+suffix,amount,'def',conditional)
      }
      for (const code of passive[id]||[]) def(Math.floor(code/10),code%10,1,undefined,undefined,false)
      const struck=(slot,j)=>{if(hit)def(slot,j,1,'受到普攻時加防','DEF when hit by basic attacks')}
      const cast=(slot,j,n=1)=>{if(casts)def(slot,j,n,'施放主動技後加防','DEF after casting')}
      const killed=(slot,j,n)=>def(slot,j,Math.min(n,stacks),'擊潰加防','DEF per defeat')
      if ([1009,1012,1037,1058,1069,1070].includes(id)) cast(id===1037||id===1058||id===1070?2:3,0,nHits(i))
      if ([2002,2004,2008,2021,2023,2024,2027].includes(id)) struck(id===2002?2:4,[2008,2027].includes(id)?1:0)
      if(id===1007 && (opts.unit==='盾'||opts.unit==='shield')){
        emit(i,5,'仁澤減傷（與防禦分計）','Benevolence damage reduction',x(5,2),'utility',false)
        emit(i,5,'手動啟動治療係數下限','Manual heal coefficient, minimum',x(5,5),'utility',true,'')
      }
      if(id===1013)emit(i,5,'手動啟動後非主目標減傷','Manual non-primary damage reduction',x(5,3),'utility',true)
      if(id===1047&&ranged){
        emit(i,4,'兵書射程增加','Book range increase',x(4,1),'utility',false,'')
        emit(i,5,'遠射增傷','Long-Range Volley damage',x(5,3))
        emit(i,5,'遠射射程增加','Volley range increase',x(5,2),'utility',false,'')
      }
      if(id===1074&&ranged&&!opts.wild)
        emit(i,5,'大地圖對玩家護盾上限','World PvP shield cap',x(5,1),'utility',true,'')
      if(id===1001 && rounds && x(2)>0)def(4,1,1,'追擊後加防','DEF after pursuit')
      if(id===1003) struck(3,0)
      if(id===1005&&rounds&&x(3))def(3,1,1,'普攻增防觸發時','DEF if basic attack buff triggers')
      if(id===1006&&casts&&times(i)[0]+1<=seconds)def(2,1,1,'戰鷹在場時加防','DEF with war eagle active')
      if(id===1006)emit(i,3,'戰鷹屬性加成','War eagle stats',x(3),'utility',true)
      if(id===1007){
        def(4,1,Math.min(front,x(4,3)),'鄰近敵軍時加防','DEF for nearby enemies')
        const healFactor=1+Math.floor(cmd/(x(3)||Infinity))*pct(x(3,1))
        emit(i,1,'單次治療係數（含統率）','Heal coefficient incl. CMD',x(1,3)*healFactor,'utility',false,'')
        emit(i,1,'自癒觸發率','Self-heal chance',x(1,4),'utility',true)
      }
      if(id===1008){
        if(hit) {
          const n=Math.min(Math.max(front,1),x(4)||1)
          // Only the first stack's full value is known. Later stacks have stat-dependent falloff.
          struck(2,0)
          if(n>1)note('張飛不屈僅計首層，第二層起的衰減未計。','Only Zhang Fei’s first DEF stack is counted. Further stacks have variable falloff.')
        }
        if(casts)emit(i,1,'虛弱觸發率','Weakness chance',x(1,4),'utility',true)
      }
      if(id===1009)def(2,1,Math.min(5,front),'附近敵軍加防','Nearby enemies DEF')
      if([1010,1062].includes(id))def(4,2,Math.floor(speed/(x(4,0)||Infinity)),'移速差加防','Speed gap DEF')
      if(id===1011)cast(2,0)
      if(id===1013)struck(2,0)
      if(id===1013&&ride)emit(i,3,'騎兵移速加成','Cavalry speed',x(3),'utility')
      if(id===1017&&opts.wild)def(3,1,1,'對野怪加防','DEF vs monsters')
      if(id===1019&&rounds)def(2,0,1,'普攻後加防','DEF after basic attack')
      if(id===1022) {
        cast(1,1)
        emit(i,3,'每次護盾係數','Shield coefficient',x(3),'utility',false,'')
        if(!ranged&&rounds)emit(i,2,'近戰普攻嘲諷機率','Melee taunt chance',x(2,1),'utility',true)
      }
      if(id===1034&&casts)emit(i,3,'每次施技期望治療係數','Expected heal coefficient per active cast',chance(x(3))*x(3,1),'utility',true,'')
      if(id===1024&&rounds)emit(i,3,'每次普攻期望治療係數','Expected heal coefficient per basic attack',chance(x(3))*x(3,1),'utility',true,'')
      if(id===1028&&casts)cast(2,0,x(1,1))
      if(id===1030&&val(1022,3,2)>0&&seconds>=val(1022,3,2))def(2,0,1,'護盾消失後加防','DEF after shield ends')
      if(id===1030)def(4,1,Math.floor(cmd/(x(4)||Infinity)),'統率加防','CMD-based DEF',false)
      if(id===1032)def(3,0,Math.min(casts,x(3,1)),'鐵索疊層加防','Iron Chain DEF')
      if(id===1035){
        def(3,1,Math.min(casts,x(3,2)),'侵蝕加防','Erosion DEF')
        def(4,4,Math.min(totalCasts,x(4,5)),'技能命中加防','Skill-hit DEF')
      }
      if(id===1037&&hit)def(4,0,1,'受到普攻首層加防','DEF on first incoming attack')
      if(id===1045)cast(1,3)
      if(id===1051&&casts)emit(i,2,'每次施技期望治療係數','Expected heal coefficient per cast',chance(x(2))*x(2,1)*nHits(i),'utility',true,'')
      if(id===1050&&hit&&x(2))def(2,1,1,'不屈觸發首層加防','First Unyielding stack')
      if(id===1046)killed(4,1,x(4,2))
      if(id===1058&&opts.wild)def(3,1,1,'對野怪加防','DEF vs monsters')
      if(id===1067&&rounds)def(4,1,1,'普攻後加防','DEF after basic attack')
      if(id===1063)def(2,0,Math.min(swings,x(2,1)),'普攻疊層加防','Basic attack DEF stacks')
      if(id===1064)def(4,0,1,'堅毅狀態加防','Steadfast DEF')
      if(id===1065 && val(1022,3))def(2,1,1,'黃天狀態加防','Yellow Heaven DEF')
      if(id===1070&&casts)emit(i,1,'每次治療係數','Heal coefficient per cast',nHits(i)*x(1,4),'utility',true,'')
      if(id===1071)def(4,3,Math.min(totalCasts,x(4,4)),'主動技疊層加防','Active skill DEF stacks')
      if(id===1072)def(3,1,Math.min(rows[0].casts,x(3,2)),'主將施技後加防','DEF following lead casts')
      if(id===1073){
        if(hit)def(2,0,Math.min(seconds,x(2,2)),'受擊疊層加防','DEF stacks when hit')
        if(casts)def(4,1,1,'護衛狀態加防','Guard DEF')
      }
      if(id===1074)killed(4,3,x(4,4))
      if(id===1075){
        def(3,1,Math.floor(speed/10),'移速差加防','Speed gap DEF')
        killed(4,3,x(4,4))
      }
      if(id===1076&&hit)def(4,1,Math.min(front,x(4,3)),'符印加防','Seal DEF')
      if(id===1077&&(opts.wild||!duel.enemyRanged))def(2,1,1,'對近戰或野怪加防','DEF vs melee or monsters')
      if(id===1006&&!duel.enemyRanged)def(4,3,1,'對近戰加防','DEF vs melee')
      if(id===1014&&duel.enemyRanged)def(2,1,1,'對遠程加防','DEF vs ranged')
      if(id===1060&&!duel.enemyRanged&&hit)def(4,1,1,'對近戰普攻加防','DEF vs melee basics')
      if(id===1077)def(4,4,Math.min(swings,x(4,6)),'普攻疊層加防','Basic attack DEF stacks')
      if(id===2001&&hit&&x(3))def(3,1,1,'不屈觸發時加防','DEF during Unyielding')
      if(id===2001&&casts&&x(4))def(4,2,1,'施技觸發加防','DEF if cast buff triggers')
      if((id===2029||id===2030)&&beaconSkill(id))def(4,0,1,beacon?'烽火臺範圍內加防':'烽火臺範圍外加防',beacon?'DEF inside beacon':'DEF outside beacon')
      if(id===2011&&beacon)def(3,0,1,'烽火臺範圍內加防','DEF inside beacon')
      if(id===1064&&beacon)def(2,1,1,'烽火臺範圍內加防','DEF inside beacon')
      if(id===2007&&rounds&&x(4,1))def(4,2,1,'普攻觸發加防','DEF if basic attack buff triggers')
      if(id===2018&&rounds&&x(3))def(3,1,1,'普攻觸發加防','DEF if basic attack buff triggers')
      if(id===2022&&rounds&&x(2))def(2,1,1,'普攻觸發加防','DEF if basic attack buff triggers')
      if(id===2018&&seconds>=x(4))def(4,1,1,'交戰後加防','In-combat DEF')
    }

    // Model one primary target plus nearby targets. All independent chances
    // use their expectation. Unmodeled conditions remain visible in skill details.
    // One result per triggering cast, shared by all hits in its active window.
    const windows=new Map()
    function timed(id,t,rate,castNow=false) {
      if(!roll)return chance(rate)
      const cycle=Math.ceil((t-opening-index(id)*interval)/(3*interval)-1e-9)-1
      const key=id*10000+cycle+Number(castNow)
      if(!windows.has(key))windows.set(key,proc(rate))
      return windows.get(key)
    }
    const sunTaken=t=>after(1047,t,3,2)?timed(1047,t,val(1047,3))*val(1047,3,1):0
    const vulnerability=t=>{
      let amount=0
      if(rounds&&t>period && val(1005,2))amount+=proc(val(1005,2)+val(1005,4))*val(1005,2,1)
      if(rounds&&t>period && after(1060,t,1,6))amount+=timed(1060,t,val(1060,1,4))*proc(val(1060,3)+val(1060,4))*val(1060,3,1)
      amount+=sunTaken(t)
      if(after(1072,t,1,3))amount+=val(1072,1,1)
      if(active(1011,t,val(1011,1,3)+val(1011,4,1)))amount+=timed(1011,t,val(1011,1,1)+val(1011,3))*val(1011,1,2)
      if(after(2018,t,2,2))amount+=timed(2018,t,val(2018,2))*val(2018,2,1)
      if(after(1009,t,4,3))amount+=timed(1009,t,val(1009,4,1))*val(1009,4,2)
      return 1+pct(amount)
    }
    const universal=ranged ? val(1074,2)+val(1047,5,3) : 0
    const skillBoost=(i,t)=>{
      const id=rows[i].id, x=(s,j=0)=>v(i,s,j)
      let plus=universal + val(1007,2,1) + val(1007,4,2)*Math.min(front,val(1007,4,3))
      if(hit)plus+=val(1013,2,1)
      if(after(2001,t,4,3))plus+=timed(2001,t,val(2001,4))*val(2001,4,1)
      if(id===1071||i===jiangAlly)plus+=val(1071,4,2)*Math.min(Math.max(0,Math.ceil((t-opening)/interval-1e-9)),val(1071,4,4))
      if(i===highStr){
        plus+=val(1034,2)+val(1036,4)+val(1058,3)+val(1069,2)+val(1069,4)
        if(after(1013,t,1,2))plus+=val(1013,1,1)
        if(after(1070,t,1,6))plus+=val(1070,1,5)
      }
      if(i===highInt){
        if(npcTest)plus+=100
        plus+=val(1024,4)+val(1067,2)+(opts.wild?val(1024,4,1):0)
        if(after(1057,t,4,1))plus+=val(1057,4)*nHits(index(1057))
      }
      if(i===highCmd)plus+=val(1030,3)
      if(i===0 && after(1072,t,1,3))plus+=val(1072,4)
      if(i!==sun && after(1047,t,1,5))plus+=val(1047,1,4)*nHits(sun)
      if(after(1035,t,1,1))plus+=val(1035,2)
      if(id===1002&&after(id,t,2,1))plus+=x(2)*nHits(i)
      if(id===1003)plus+=x(2)*Math.min(stacks,x(2,1))
      if(id===1008&&hit)plus+=x(4,2)*Math.max(1,front)
      if(id===1025)plus+=x(4,3)
      if(id===1030)plus+=x(4,4)
      if([1032,1033,1047,2009,2011].includes(id))plus+=x(4)
      if(id===1046)plus+=x(4)*Math.min(stacks,x(4,2))
      if(id===1051)plus+=x(3)
      if(id===1058)plus+=x(4,2)
      if(id===2018 && t>=x(4))plus+=x(4,2)*speed
      if(id===2020)plus+=x(3)
      if(id===2023&&hit)plus+=x(4,1)
      if(id===2024)plus+=x(4,2)
      if(id===2027)plus+=x(2)
      return 1+pct(plus)
    }
    function activeCoefficient(i,t,weight=1) {
      const id=rows[i].id, x=(s,j=0)=>v(i,s,j)
      const str=team[i].stats?.str||0, int=team[i].stats?.int||0
      const n=nHits(i), extra=Math.max(0,n-1)
      const ticks=d=>Math.min(Math.max(0,Math.floor(seconds-t)),d)
      let main=x(1,area.has(id)?2:id===1002||id===1009?1:0)
      let collateral=0, later=0
      const delayed=[]
      const defer=(sec,value)=>{delayed.push([sec,value]);later+=value}
      const repeatDot=(duration,amount)=>{for(let k=1;k<=ticks(duration);k++)defer(k,amount)}
      if (id===1002||id===1009) {
        collateral=extra*(x(1,2)+(ride&&id===1002 ? x(1,3):0))
        if(id===1009)main+=x(4)
        if(id===1002)main+=Math.floor(Math.max(0,str-targetStr)/(x(4)||Infinity))*x(4,1)
      }
      if([1004,1022,1046,1064,2008,2021,2024].includes(id)||beaconSkill(id))
        main+=x([1004,1064,2021].includes(id)?3:2)
      if (area.has(id)) collateral=extra*main*(id===1076?1:pct(x(1,3)))
      if(id===1003||id===1033)main+=x(1,1)*Math.max(0,int-targetInt)
      if(id===1004){
        const count=ticks(x(1,3))*x(1,1)
        for(let k=1;k<=count;k++)
          defer(Math.ceil(k/x(1,1)),x(1,2)*(1+pct(x(4)*Math.min(x(4,1),k))))
      }
      if([1005,1007,1066,2001].includes(id))main+=proc(x(1,1))*x(1,2)
      if(id===2002)main+=proc(x(3))*x(3,1)
      if([1006,1039,2005,2006,2020].includes(id))main+=proc(x(4))*x(4,1)
      if([1065,2004].includes(id))main+=proc(x(4,2))*x(4,3)
      if(id===1012){
        main+=int*x(1,4)
        repeatDot(x(2,2),timed(1012,t,x(2),true)*x(2,1))
      }
      if(id===1014)main+=Math.max(0,str-targetStr)*x(1,1)
      if(id===1025)main+=Math.floor(speed/(x(1,1)||Infinity))*x(1,2)

      if(id===1033&&opts.wild)main+=x(4,1)
      if(id===1035)repeatDot(x(1,4),x(1,2)*x(1,3)*(1+(opts.wild?pct(x(2,1)):0)))
      if(id===1047)main+=x(2)
      if(id===1057){
        const fire1=after(1012,t,2,2)?timed(1012,t,val(1012,2)):0
        const fire2=after(1060,t,1,6)?timed(1060,t,val(1060,1,4)):0
        main+=x(2)*(1-(1-fire1)*(1-fire2))
      }
      if(id===1060)repeatDot(x(1,6),timed(1060,t,x(1,4),true)*x(1,5))
      if(id===1067)main+=proc(x(1,1)+x(4))*x(1,2)*x(1,3)
      if(id===1071) {
        const boost=highInt!==i ? Math.min(x(4,1),pct(x(4))*peak('int')) : 0
        if(str>targetStr)main+=x(1,1)
        if(int+boost>targetInt)main+=x(1,2)
      }
      if(id===1074&&x(6,1))main+=Math.min(targets,x(6,1))*x(6,2)
      if(id===2018)main+=speed*x(1,1)
      let crit=1

      if(id===1074)crit+=proc(Math.min(stacks,x(4,4))*x(4,1))*pct(x(4,2))
      // Skill 2233 affects all enemies hit. Assume the same ordered targets.
      const one=extra?collateral/extra:0
      if(extra && sun>=0 && collateral)
        collateral*=1+pct(sunTaken(t))*Math.min(extra,Math.max(0,nHits(sun)-1))/extra
      const boosted=skillBoost(i,t), taken=vulnerability(t), direct=(main*taken+collateral)*boosted
      const plain=direct*crit+later*boosted
      const critDelta=i===0?direct*pct(critBonus):0
      const critHit=critDelta && roll && mainCrit>0 && mainCrit<1 ? roll(mainCrit) : mainCrit
      const mean=plain+critDelta*critHit
      const bin=bins[i],sec=tick(t)
      bin.skill[sec]+=weight*(direct*crit+critDelta*critHit)
      if(side.length){
        const bonus=i===0?pct(critBonus)*critHit:0
        const mult=weight*boosted*(crit+bonus)
        const share=i===0&&pang?bonus/(crit+bonus):0
        if(one)splash(bin,sec,'skill',n,j=>one*mult*(sun>=0&&j<nHits(sun)?1+pct(sunTaken(t)):1),share)
        if(id===1074&&x(6,1))splash(bin,sec,'skill',x(6,1),x(6,2)*taken*mult,share)
      }
      if(id===1004||id===1076)bin.lowHp[sec]+=weight*(id===1004?x(3,2):x(1,6))*taken*boosted*(crit+(i===0?pct(critBonus)*critHit:0))
      for(const [offset,amount] of delayed)bin.skill[tick(t+offset)]+=weight*amount*boosted
      if(i===0 && pang)bin.crit[sec]+=weight*critDelta*critHit
      if(canHeal){
        if(id===1007)bin.heals[sec]+=x(1,3)*healBoost
        if(id===1034)bin.heals[sec]+=proc(x(3))*x(3,1)
        if(id===1035)bin.heals[sec]+=x(4,6)
        if(id===1051)bin.heals[sec]+=proc(x(2))*x(2,1)*n
        if(id===1070)bin.heals[sec]+=n*x(1,4)
      }
      if(!roll)events.push({i,t:round(t),type:weight===1?'cast':'recast',weight,plain,critical:plain+critDelta,mean})
    }
    // Normal coefficient is 10 in skill 5001. The 'basic' input permits
    // separate per-general calibration, with one attack per combat second.
    const teamBasic=universal+val(1017,2)+val(2007,2)+val(2025,4)
    const pursuit=val(1017,4)+val(1049,4)+val(1063,4)+val(1073,4)
    function normalRatio(i,t,turn) {
      const id=rows[i].id,x=(s,j=0)=>v(i,s,j)
      let bonus=teamBasic, rate=pursuit, extra=0
      if(i===highInt)bonus+=Math.min(val(1024,2,2),val(1024,2)+peak('int')*val(1024,2,1))
      if(i===0 && index(1063)>0)bonus+=val(1063,3,1)
      if(i===0 && hit)bonus+=val(1073,2,1)*Math.min(t,val(1073,2,2))
      if((i===0||id===1045)&&after(1045,t,1,2))rate+=val(1045,1,1)
      if(i===0||id===1045)bonus+=val(1045,4,7)
      if(id===1001){
        if(after(id,t,1,2))bonus+=x(1,1)
        rate+=x(2)
      }
      if([1010,1062].includes(id)) {
        if(id===1010){bonus+=x(2); rate+=x(3)}
        if(x(4,4)>0&&((t-1)%x(4,4))<x(4,3))bonus+=Math.floor(speed/(x(4)||Infinity))*x(4,1)
      }
      if([1011,2008,2027].includes(id))bonus+=x(4)
      if([1016,1050].includes(id)&&after(id,t,1,3))extra+=Math.floor(team[i].stats[id===1016?'str':'cmd']/(x(1,1)||Infinity))*x(1,2)
      if(id===1019)bonus+=x(4,10)
      if((id===2029||id===2030)&&beaconSkill(id))bonus+=x(4,1)
      if(id===2016&&beacon)extra+=x(2)
      if(id===1023&&after(id,t,1,3))bonus+=proc(x(1,1))*x(1,2)
      if(id===2002)bonus+=x(4,1)
      if([1036,2004,2006,2009].includes(id))bonus+=x(3)
      if(id===1063&&i===0)rate+=x(3)
      if(id===1064)bonus+=x(4,3)
      if(id===1066)bonus+=x(4,1)
      if(id===1077){bonus+=x(3)+x(3,1)*Math.min(team.length*(turn-1),x(3,2));rate+=x(4)}
      if(id===2007)rate+=x(4)
      if([2016,2022].includes(id)&&after(id,t,1,3))extra+=proc(x(1,1))*x(1,2)
      if(id===2021&&hit)bonus+=x(4,1)
      if(id===2025)bonus+=x(2)
      const crit=id===1077 ? 1+proc(x(4,1))*pct(x(4,2)+(duel.enemyRanged?0:x(4,3))):1
      // Zhao Yun's book: subProb=0.03 and clientMaxRepeat includes the first pursuit.
      let pursuitHits=proc(rate)
      if(id===1001&&x(2)>0){
        let p=pursuitHits
        for(let repeat=1;repeat<x(4);repeat++){
          p*=proc(rate-3*repeat)
          pursuitHits+=p
        }
      }
      if(id===1016||id===2023||id===2028){
        const slot=id===2023?3:2, k=id===1016?2:1
        extra+=Math.min(targets-1,x(slot,k))*x(slot,k+1)
        if(side.length)splash(bins[i],tick(t),'basic',1+x(slot,k),
          basic*(1+pursuitHits)*(1+pct(bonus))*x(slot,k+1)/10*crit*vulnerability(t))
      }
      return (1+pursuitHits)*(1+pct(bonus))*(1+extra/10)*crit*vulnerability(t)
    }
    for(const [i,row] of rows.entries()){
      if(!row.unavailable){
        let chainUntil=-1
        for(const t of times(i)){
          bins[i].casts[tick(t)]++
          activeCoefficient(i,t)
          if(row.id===1003&&t+1<=seconds&&v(i,4)>0){
            const repeat=proc(v(i,4))
            if(repeat)activeCoefficient(i,t+1,repeat)
          }
          // Skill 2156 has a non-stacking mark. Damage must exceed the
          // troop-loss threshold before expiry. We do not infer HP from ATK.
          if(row.id===1032 && opts.chain && t>=chainUntil){
            const when=round(t+pang.delay)
            chainUntil=when
            if(when<=seconds && pang.delay<=v(i,1,1)){
              const amount=v(i,1,3)*(1+pct(v(i,4,2)))*skillBoost(i,when)*vulnerability(when)
              events.push({i,t:when,type:'chain',weight:1,plain:amount,critical:amount,mean:amount})
              bins[i].skill[tick(when)]+=amount
              pang.followUps++
            }
          }
        }
        if(row.id===1022&&v(i,3,2)>0&&v(i,4,2)>0){
          const triggers=Math.floor(seconds/v(i,3,2))
          for(let k=1;k<=triggers;k++){
            const when=k*v(i,3,2), amount=v(i,4,2)*skillBoost(i,when)
            bins[i].skill[tick(when)]+=Math.min(v(i,4,1),targets)*amount
            if(side.length)splash(bins[i],tick(when),'skill',v(i,4,1),amount)
          }
          note('張角兵書假設每次護盾週期結束時觸發。','Zhang Jiao’s book is modeled at the end of each shield cycle.')
        }
      }
      if(basic) for(let turn=1;turn<=rounds;turn++){
        const sec=tick(turn*period)
        bins[i].normal[sec]+=basic*normalRatio(i,turn*period,turn)
        if(canHeal&&row.id===1024)bins[i].heals[sec]+=proc(v(i,3))*v(i,3,1)
      }
    }
    // Attrition is a forward scenario, independent of damage units. A replay
    // endpoint already includes healing/shields, so never apply those twice.
    const start=cap(opts.start,1,999999,15000)
    const end=opts.endCount>=0?cap(opts.endCount,0,999999):start
    const replay=!!opts.byCount
    const pressure=replay?0:cap(opts.pressure,0,99999)
    const passiveDef=teamDefs()
    const periodZ=canHeal?val(1022,3,2):0
    let left=start, reserve=replay?0:cap(opts.shield,0,999999)
    let yellow=0,ning=0,ningEnd=0,shieldEnded=-Infinity
    let restored=0,absorbed=0,prevented=0,rider=0,alive=0
    let low=0,high=0,critDmg=0,leadHits=0
    const trace=[]
    const stacksAt=(id,t)=>Math.min(rows[index(id)]?.casts||0,Math.max(0,Math.ceil((t-opening-index(id)*interval)/(3*interval)-1e-9)))
    const healers=canHeal&&[1007,1024,1030,1034,1035,1051,1070,1010].some(id=>index(id)>=0)
    const shieldZ=val(1022,3)*levy,shieldN=val(1076,1,3)*levy
    const iron=opts.unit==='盾'||opts.unit==='shield'
    const relief=(1-chance(opts.guard||0))*(1-chance(opts.unitGuard||0))*(1-(iron&&auto?chance(val(1007,5,2)):0))
    const supportDef=auto?val(1007,4,1)*Math.min(front,val(1007,4,3)):0
    const incomingSkill=hit?chance(opts.skillShare??50):1
    const perHit=(id,t,slot,a)=>after(id,t,slot,a)?val(id,slot,a-1):0
    function defenseAt(t) {
      if(!auto)return passiveDef
      const swings=rounds?Math.floor((t-1)/period+1e-9)*team.length:0
      let d=passiveDef+supportDef+perHit(1022,t,1,2)
      d+=duel.enemyRanged?val(1014,2,1):val(1006,4,3)
      if(!duel.enemyRanged||opts.wild)d+=val(1077,2,1)
      if(opts.wild)d+=val(1017,3,1)+val(1058,3,1)
      if(hit&&incomingSkill<1&&t>1)d+=val(1003,3)+val(1008,2)+val(1013,2)+val(1037,4)
      if(t<=shieldEnded+val(1030,2,1))d+=val(1030,2)
      if(after(1028,t,2,1))d+=val(1028,2)*val(1028,1,1)
      d+=Math.min(stacksAt(1032,t),val(1032,3,1))*val(1032,3)
      d+=Math.min(leadHits,val(1072,3,2))*val(1072,3,1)
      d+=Math.min(swings,val(1063,2,1))*val(1063,2)+Math.min(swings,val(1077,4,6))*val(1077,4,4)
      if(lowHP(1004,2,left,start))d+=val(1004,2,2)
      if(left*100<start*val(1072,4,2))d+=val(1072,4,3)
      if(left*100>start*val(1063,4,2))d+=val(1063,4,3)
      return d
    }
    for(const r of rows){r.coefficient=0;r.casts=0}
    for(let t=1;t<=seconds;t++){
      const initial=left
      let normal=0,skill=0,heals=0,block=0,lost=0,saved=0
      let def=passiveDef
      if(left>0){
        alive=t
        def=defenseAt(t)
        if(periodZ&&(t-1)%periodZ===0)yellow=shieldZ
        if(shieldN&&bins[index(1076)]?.casts[t-1]){
          ning=shieldN
          ningEnd=t+val(1076,1,5)-1
        }
        const normalFactor=response(left,foe,'basic'), skillFactor=response(left,foe,'skill')
        const ramp=opts.aimed?1+.003*Math.min(t,10):1
        const out=attack*duel.outgoing*ramp
        const basicMult=out*normalFactor, skillMult=out*scale*skillFactor
        const sideN=[0,0,0],sideS=[0,0,0]
        for(const [i,row] of rows.entries()){
          const bin=bins[i]
          let coefficient=bin.skill[t]
          if(row.id===1004&&lowHP(1004,3,left,start))coefficient+=bin.lowHp[t]
          if(row.id===1076&&reserve+yellow+ning>0)coefficient+=bin.lowHp[t]
          row.casts+=bin.casts[t]
          row.coefficient+=coefficient
          normal+=bin.normal[t]
          skill+=coefficient*scale
          if(side.length)for(let k=0;k<3;k++){
            sideN[k]+=bin.sideBasic[k][t]
            sideS[k]+=bin.sideSkill[k][t]*scale
          }
          row.basicDps+=(bin.normal[t]+(bin.sideBasic?.[1][t]||0))*basicMult/seconds
          row.skillDps+=(coefficient+(bin.sideSkill?.[1][t]||0))*skillMult/seconds
          critDmg+=(bin.crit[t]+(bin.sideCrit?.[t]||0))*skillMult
          if(healers)heals+=bin.heals[t]*levy+(row.id===1010?coefficient*skillMult*pct(val(1010,1,1)):0)
        }
        if(bins[0]?.skill[t])leadHits++
        if(opts.rider&&t%9===0){
          skill+=210*scale
          // Charge damage is divided among up to five targets.
          const split=side.map(d=>d.skill)
          const adjustment=k=>210/targets*sum(split,r=>r[k])
          for(let k=0;k<3;k++)sideS[k]+=adjustment(k)*scale
          rider+=(210+adjustment(1))*skillMult
        }
        if(!roll){
          for(const edge of [-1,1]){
            const estimate=out*((normal+sideN[edge+1])*response(left,foe,'basic',edge)+
              (skill+sideS[edge+1])*response(left,foe,'skill',edge))
            if(edge<0)low+=estimate
            else high+=estimate
          }
        }
        normal=(normal+sideN[1])*basicMult
        skill=(skill+sideS[1])*out*skillFactor
        if(replay){
          left=start+(end-start)*t/seconds
        }else{
          // One combined incoming packet per second, after outgoing actions.
          const baseLoss=pressure*duel.incoming
          const basicDef=def+(auto&&!duel.enemyRanged?val(1060,4,1):0)
          let strikes=baseLoss*relief*(1-incomingSkill)*response(15000,basicDef,'basic')
          let spells=baseLoss*relief*incomingSkill*response(15000,def,'skill')
          if(auto){
            for(const id of [1008,1037])if(after(id,t,1,6)){
              const weakness=1-timed(id,t,val(id,1,4)+(id===1037?val(id,3):0))*chance(val(id,1,5))
              strikes*=weakness
              spells*=weakness
            }
          }
          let incoming=strikes+spells
          const beforeShields=incoming
          const absorb=value=>{
            const used=Math.min(incoming,value)
            incoming-=used
            block+=used
            return value-used
          }
          const wasYellow=yellow
          yellow=absorb(yellow)
          ning=absorb(ning)
          reserve=absorb(reserve)
          if(periodZ&&(t-1)%periodZ+1>=val(1022,3,1))yellow=0
          if(t>=ningEnd)ning=0
          if(wasYellow&&!yellow)shieldEnded=t
          if(auto&&incoming>0&&after(1028,t,1,6))incoming*=1-spells/beforeShields*chance(val(1028,1,2)*val(1028,1,1))
          saved=Math.max(0,baseLoss-block-incoming)
          lost=Math.min(left,incoming)
          left-=lost
          if(healers&&lost>0){
            if(after(1007,t,1,6))heals+=proc(val(1007,1,4))*val(1007,1,5)*healBoost*levy
            if(strikes>0&&after(1030,t,1,6))heals+=val(1030,1,4)*levy
          }
          heals=left>0?Math.min(start-left,heals+cap(opts.heal,0,99999)):0
          left+=heals
          restored+=heals
          prevented+=saved
          absorbed+=block
        }
      }
      if(!roll)trace.push({t,initial,left,normal,skill,heals,block,lost,def,shield:reserve+yellow+ning})
    }
    for(const r of rows){
      r.dps=r.basicDps+r.skillDps
      for(const s of r.skills)s.indices.sort((a,b)=>a-b)
    }
    if(pang){
      pang.dps=critDmg/seconds
      pang.followUps=events.filter(e=>e.type==='chain'&&e.t<=alive).length
    }
    events.sort((a,b)=>a.t-b.t||a.i-b.i)
    const total=key=>sum(rows,r=>r[key])
    const extra=rider/seconds,riderCoef=opts.rider?Math.floor(alive/9)*210:0
    const coefficient=total('coefficient')+riderCoef
    return {
      rows,notes,effects,pang,events:events.filter(e=>e.t<=alive),extra,
      dps:total('dps')+extra,skillDps:total('skillDps')+extra,basicDps:total('basicDps'),
      coefficient,perSec:coefficient/seconds,
      trace,restored,absorbed,prevented,left,alive,low:low/seconds,high:high/seconds,
      defPct:total('defPct'),conditionalDefPct:total('conditionalDefPct')
    }
  }
  // Percentiles of whole squads, including correlated effects. Reusing the
  // same sequence avoids changes caused by merely redrawing a formation.
  function sample(team,opts,details,count=512) {
    let state=0x76ac24d1
    const draw=p=>{
      state^=state<<13;state^=state>>>17;state^=state<<5
      return (state>>>0)/4294967296<p ? 1 : 0
    }
    const data=new Float64Array(count)
    for(let i=0;i<count;i++)data[i]=run(team,opts,details,draw).dps
    data.sort()
    return {low:data[Math.ceil(count*.1)-1],high:data[Math.ceil(count*.9)-1],mean:sum(data,x=>x)/count,count}
  }
  return {run,sample,response,matchup}
})()

// Use the same engine in a dedicated worker. Only the formation and the
// three skill tables are received. Battle files never enter this worker.
if(typeof document==='undefined' && typeof self!=='undefined' && typeof self.postMessage==='function'){
  self.onmessage=({data:{team,opts,details}})=>{
    self.postMessage(globalThis.simEngine.sample(team,opts,details))
  }
}


