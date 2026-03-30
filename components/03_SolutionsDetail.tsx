
import React from 'react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface SolutionDetailProps {
  lang: Language;
  type: 'aerospace' | 'railway' | 'lev' | 'defense';
}

export const SolutionDetail: React.FC<SolutionDetailProps> = ({ lang, type }) => {
  const t = translations[lang].solutions;

  if (type === 'aerospace') {
    return (
      <div className="min-h-screen bg-black">
        <PageHeader label="Aerospace Power" title1={t.s1} backgroundImage="https://i.postimg.cc/LspGBSWS/UAM.png" />
        <div className="max-w-[1350px] mx-auto px-6 py-32 space-y-36">
          {/* Product 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <div className="w-full flex justify-center order-1 lg:order-2 lg:col-span-3">
              <img src="https://i.postimg.cc/BvkNLhpt/KAI_배터리모듈_V1.png" alt="AAM BATTERY" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs */}
            <div className="space-y-16 text-white order-2 lg:order-1 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">AAM BATTERY</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">High Performance Battery Module</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Configuration</span>
                      <span className="font-mono text-right text-white">220s20p</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical / Min)</span>
                      <span className="font-mono text-right text-white">210.0Ah / 204.0Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy (Typical / Min)</span>
                      <span className="font-mono text-right text-white">159.4KWh / 154.8KWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energe Denesity</span>
                      <span className="font-mono text-right text-white">217.54Wh/Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Charge / Nom / Discharge)</span>
                      <span className="font-mono text-right text-white">924V / 759V / 550V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell</span>
                      <span className="font-mono text-right text-white">Amprius SA88</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cooling System</span>
                      <span className="font-mono text-right text-white">Liquid</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-white/20"></div>

          {/* Product 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <div className="w-full flex justify-center order-1 lg:order-2 lg:col-span-3">
              <img src="https://i.postimg.cc/7YRCypZs/넥스트에어로_V2.png" alt="Product 2" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs */}
            <div className="space-y-16 text-white order-2 lg:order-1 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">AIRCRAFT BATTERY</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">Hydrogen Hybrid Ultralight Aircraft</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Configuration</span>
                      <span className="font-mono text-right text-white">96s18p</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical / Min)</span>
                      <span className="font-mono text-right text-white">80.0Ah / 77.36Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy (Typical / Min)</span>
                      <span className="font-mono text-right text-white">28.0KWh / 27.0KWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energe Denesity</span>
                      <span className="font-mono text-right text-white">150.02Wh/Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Charge / Nom / Discharge)</span>
                      <span className="font-mono text-right text-white">403.2V / 349.4V / 240V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell</span>
                      <span className="font-mono text-right text-white">LGES H52A</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cooling System</span>
                      <span className="font-mono text-right text-white">-</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-white/20"></div>

          {/* Product 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <div className="w-full flex justify-center order-1 lg:order-2 lg:col-span-3">
              <img src="https://i.postimg.cc/4xgV7Dpm/Battery_Module_복합재.png" alt="Defense Battery" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs */}
            <div className="space-y-16 text-white order-2 lg:order-1 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">DRONE BATTERY</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">Payload 10kg Transport Drone Battery</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Configuration</span>
                      <span className="font-mono text-right text-white">24s16p</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical / Min)</span>
                      <span className="font-mono text-right text-white">80.0Ah / 77.6Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy (Typical / Min)</span>
                      <span className="font-mono text-right text-white">6.9KWh / 6.7KWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energe Denesity</span>
                      <span className="font-mono text-right text-white">189.9Wh/Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Charge / Nom / Discharge)</span>
                      <span className="font-mono text-right text-white">100.8V / 86.4V / 60V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell</span>
                      <span className="font-mono text-right text-white">Moli P50B </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cooling System</span>
                      <span className="font-mono text-right text-white">-</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product 3
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image
            <div className="w-full flex justify-center order-1 lg:order-1 lg:col-span-3">
              <img src="https://i.postimg.cc/7YRCypZs/넥스트에어로_V2.png" alt="Product 2" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs
            <div className="space-y-16 text-white order-2 lg:order-2 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">Aircraft Battery</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">Hydrogen Hybrid Ultralight Aircraft</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Customer</span>
                      <span className="font-mono text-right text-white">Next Aerospace</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Max/Nom/Min)</span>
                      <span className="font-mono text-right text-white">0V / 0V / 0V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical)</span>
                      <span className="font-mono text-right text-white">0 Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy</span>
                      <span className="font-mono text-right text-white">0 kWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Configuration</span>
                      <span className="font-mono text-right text-white">0 Module</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Weight</span>
                      <span className="font-mono text-right text-white">0 kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Maker</span>
                      <span className="font-mono text-right text-white">LGES</span>
                    </div>                    
                  </div>
                </div>

                {/* Module Specifications
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Module Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Maker</span>
                      <span className="font-mono text-right text-white">Maker Name</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Max/Nom/Min)</span>
                      <span className="font-mono text-right text-white">0V / 0V / 0V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical)</span>
                      <span className="font-mono text-right text-white">0 Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy</span>
                      <span className="font-mono text-right text-white">0 kWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Configuration</span>
                      <span className="font-mono text-right text-white">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          */}

        </div>
      </div>
    );
  }

  if (type === 'railway') {
    return (
      <div className="min-h-screen bg-black">
        <PageHeader label="Transit Systems" title1={t.s2} title2="" backgroundImage="https://i.postimg.cc/gkVCxfx3/train.png" />
        <div className="max-w-[1350px] mx-auto px-6 py-32 space-y-36">
          {/* Product 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <div className="w-full flex justify-center order-1 lg:order-2 lg:col-span-3">
              <img src="https://i.postimg.cc/rm4jSSZQ/EMU_320_V1.png" alt="KR EMU-320" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs */}
            <div className="space-y-16 text-white order-2 lg:order-1 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">TRAIN BATTERY</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">High-speed Train Battery System</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Configuration</span>
                      <span className="font-mono text-right text-white">-</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Typical)</span>
                      <span className="font-mono text-right text-white">43.2Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy (Min)</span>
                      <span className="font-mono text-right text-white">36.8KWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energe Denesity</span>
                      <span className="font-mono text-right text-white">216Wh/Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Charge / Nom / Discharge)</span>
                      <span className="font-mono text-right text-white">105V / 92V / 85V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell</span>
                      <span className="font-mono text-right text-white">SolarEdge 103E </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cooling System</span>
                      <span className="font-mono text-right text-white">-</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'lev') {
    return (
      <div className="min-h-screen bg-black">
        <PageHeader label="Light Mobility" title1={t.s3} title2="" backgroundImage="https://i.postimg.cc/TPCg7Yp2/clubcar.png" />
        <div className="max-w-[1350px] mx-auto px-6 py-36">
          {/* Product 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">
            {/* Image */}
            <div className="w-full flex justify-center order-1 lg:order-2 lg:col-span-3">
              <img src="https://i.postimg.cc/BZRxsL6x/LEV_배터리팩.png" alt="LEV" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            
            {/* Specs */}
            <div className="space-y-16 text-white order-2 lg:order-1 lg:col-span-2">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 whitespace-nowrap">LEV</h2>
                <p className="text-xl md:text-2xl text-zinc-400 font-medium tracking-wide whitespace-nowrap">Light Electric Vehicle Battery</p>
              </div>

              <div className="space-y-12">
                {/* Pack Specifications */}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Pack Specifications</h3>
                  <div className="h-px w-full bg-white/20 mb-6"></div>
                  <div className="space-y-4 text-sm md:text-base">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell Configuration</span>
                      <span className="font-mono text-right text-white">96s9p</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Capacity (Min)</span>
                      <span className="font-mono text-right text-white">43.2Ah</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energy (Min)</span>
                      <span className="font-mono text-right text-white">15.1KWh</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Energe Denesity</span>
                      <span className="font-mono text-right text-white">143Wh/Kg</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Voltage (Charge / Nom / Discharge)</span>
                      <span className="font-mono text-right text-white">403V / 350V / 326V</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cell</span>
                      <span className="font-mono text-right text-white">LGES M50L </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-400">Cooling System</span>
                      <span className="font-mono text-right text-white">-</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'defense') {
    return (
      <div className="min-h-screen bg-black">
        <PageHeader label="Defense Solutions" title1={t.s4} title2="" backgroundImage="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=2500" />
        <div className="max-w-[1350px] mx-auto px-6 py-36">

        </div>
      </div>
    );
  }

  return null;
};