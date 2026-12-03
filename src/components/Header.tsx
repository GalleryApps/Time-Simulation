import React, { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onExportLaTeX: () => void;
  onOpenSearch?: () => void;
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  activeTab, 
  setActiveTab, 
  onExportLaTeX, 
  onOpenSearch,
  isDark = false,
  onToggleTheme
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navCategories = [
    {
      label: 'Core Synthesis & Papers',
      items: [
        { id: 'refined-model-tech', name: 'Refined Model & Future Tech', badge: '1,740 pts' },
        { id: 'harmonized-model', name: 'The Harmonized Model (IGRT)', badge: '1,740 pts' },
        { id: 'harmonized-paper', name: 'Harmonized Model Research Paper', badge: 'Full Paper' },
        { id: 'igrt-h12-paper', name: 'Follow-Up Paper (IGRT-H12: 5D & Portals)', badge: 'H12' },
        { id: 'igrt-h13-paper', name: 'Paper 13 (IGRT-H13: Code, 5D & White Holes)', badge: 'H13' },
        { id: 'clock-speed-paper', name: 'Paper 14 (Clock Speed vs. Curved Space)', badge: 'P14' },
        { id: 'synthese-paper', name: 'Paper 15 (Synthese: Who Is the Observer?)', badge: 'P15' },
        { id: 'retrocausality-paper', name: 'Paper 16 (The Universe Remembers Its Future)', badge: 'P16' },
        { id: 'mind-compression-paper', name: 'Paper 17 (Mind: Eternal Conscious Space)', badge: 'New' },
        { id: 'journal', name: 'Full Journal Manuscript', badge: '500-Crit.' },
        { id: 'pubdoc', name: '4-Page Publication & Verdict', badge: 'Archival' },
        { id: 'layman', name: "Layman's Guide", badge: 'Accessible' },
      ]
    },
    {
      label: 'Interactive Simulators',
      items: [
        { id: 'universesim', name: 'Dual Universe Sim (Model A vs B)', badge: 'Live Canvas' },
        { id: 'igrt', name: 'IGRT Synthesis Lab', badge: '2:1 Audio' },
        { id: 'robustness', name: 'Robustness (Monte Carlo Engine)', badge: '20k Runs' },
        { id: 'simulator', name: 'RES-RAG Dynamics Lab', badge: 'Interactive' },
      ]
    },
    {
      label: 'Audits & Matrices',
      items: [
        { id: 'site-improvements', name: '360+20 Harmonized Upgrades', badge: 'Verified' },
        { id: 'criteria500', name: '500-Criterion Adversarial Matrix', badge: 'Filterable' },
        { id: 'harmonized-stresstest', name: 'Harmonized Solo Re-Stress-Test', badge: '980 Vectors' },
        { id: 'matrix100', name: '500-Factor Stress-Test Matrix', badge: 'Detailed' },
        { id: 'harmonization', name: '1,500 Harmonization & 6 Studies', badge: 'Theorems' },
      ]
    },
    {
      label: 'Adversarial Stress-Tests',
      items: [
        { id: 'p15-panel-60-stress', name: '60-Expert Stress-Test · Paper 15 (400 Recs)', badge: '1,200 pts' },
        { id: 'p15-panel-50', name: '50-Expert Synthese Panel · Paper 15 (200 Recs)', badge: '1,000 pts' },
        { id: 'mind-panel-40', name: '40-Expert Provenance Panel · Paper 17 (200 Recs)', badge: '800 pts' },
        { id: 'mind-panel-50', name: '50-Expert Adversarial Panel · Paper 17 (200 Recs)', badge: '1,000 pts' },
        { id: 'mind-panel-30', name: '30-Expert Stress Test · Paper 17 (200 Recs)', badge: '200 Recs' },
        { id: 'mind-panel-25', name: '25-Expert Panel · Paper 17 (100 Recs)', badge: '100 Recs' },
        { id: 'mind-graphics-panel-20', name: '20-Expert Graphics Panel · Paper 17 (12 Plates)', badge: '12 Plates' },
        { id: 'h11-panel-400', name: '200-Expert CQG Unification Panel · Paper 11 (400 Recs)', badge: '400 Recs' },
        { id: 'h11-panel-200', name: '200-Expert Panel · Paper 11 (H11)', badge: '200 Recs' },
        { id: 'h13-panel-150', name: '200-Expert Panel · Paper 13 (H13)', badge: '200 Recs' },
        { id: 'p14-panel-200', name: '200-Expert Panel · Paper 14 (Clock)', badge: '200 Recs' },
        { id: 'adversarial-panel-580', name: '580-Criterion Adversarial Stress Test', badge: '1,740 pts' },
        { id: 'redteam', name: '20 Red-Team Hard Attacks', badge: '4 Waves' },
        { id: 'counterfactual', name: '14 Counterfactual Worlds', badge: 'Phase Space' },
      ]
    },
    {
      label: 'Four Evolution Phases',
      items: [
        { id: 'phase1', name: 'Phase 1: WDW Freeze', badge: 'Gravity' },
        { id: 'phase2', name: 'Phase 2: Covariance & LIV', badge: 'Astrophysics' },
        { id: 'phase3', name: 'Phase 3: Cosmic Bounce', badge: 'Cosmology' },
        { id: 'phase4', name: 'Phase 4: Empirical Verdict', badge: 'Metrology' },
      ]
    }
  ];

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between gap-2 sm:gap-4 border-b border-[#EAE2D2] dark:border-[#1E293B] bg-[#FDFBF7]/95 dark:bg-[#081026]/95 px-3 sm:px-5 py-3 backdrop-blur-md transition-colors max-w-full overflow-x-clip">
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => setActiveTab('refined-model-tech')}
            className="text-lg sm:text-xl font-['Playfair_Display'] font-normal tracking-tight text-[#081026] dark:text-[#FDFBF7] whitespace-nowrap text-left hover:text-[#EA580C] transition-colors"
          >
            Chronos-QG
          </button>
        </div>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5 text-[11px] 2xl:text-xs font-['Poppins'] text-[#475569] dark:text-[#94A3B8] min-w-0">
          <button
            onClick={() => setActiveTab('refined-model-tech')}
            className={`hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'refined-model-tech' ? 'text-[#EA580C] font-semibold border-b-2 border-[#EA580C] pb-0.5' : ''}`}
          >
            Refined Model &amp; Future Tech
          </button>
          <button
            onClick={() => setActiveTab('harmonized-model')}
            className={`hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'harmonized-model' ? 'text-[#EA580C] font-semibold border-b-2 border-[#EA580C] pb-0.5' : ''}`}
          >
            The Harmonized Model
          </button>
          <button
            onClick={() => setActiveTab('harmonized-stresstest')}
            className={`hidden 2xl:inline-block hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'harmonized-stresstest' ? 'text-[#EA580C] font-semibold border-b-2 border-[#EA580C] pb-0.5' : ''}`}
          >
            Harmonized Solo Stress-Test
          </button>
          <button
            onClick={() => setActiveTab('harmonized-paper')}
            className={`hover:text-[#15803D] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'harmonized-paper' ? 'text-[#15803D] font-semibold border-b-2 border-[#15803D] pb-0.5' : ''}`}
          >
            Research Paper (H11)
          </button>
          <button
            onClick={() => setActiveTab('igrt-h12-paper')}
            className={`hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'igrt-h12-paper' ? 'text-[#EA580C] font-semibold border-b-2 border-[#EA580C] pb-0.5' : ''}`}
          >
            Follow-Up (H12)
          </button>
          <button
            onClick={() => setActiveTab('universesim')}
            className={`hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 ${activeTab === 'universesim' ? 'text-[#EA580C] font-semibold border-b-2 border-[#EA580C] pb-0.5' : ''}`}
          >
            Universe Sim (A vs B)
          </button>

          {/* All Modules Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 hover:text-[#081026] dark:hover:text-[#FDFBF7] transition-colors whitespace-nowrap shrink-0 font-medium py-1"
            >
              <span>Explore All 32 Modules</span>
              <span className="text-[10px] transform transition-transform" style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none' }}>▼</span>
            </button>

            {dropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setDropdownOpen(false)} 
                />
                <div className="absolute right-0 xl:left-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#0B1530] border border-[#EAE2D2] dark:border-[#1E293B] shadow-2xl p-3 z-50 space-y-3 max-h-[80vh] overflow-y-auto">
                  {navCategories.map((cat) => (
                    <div key={cat.label} className="space-y-1">
                      <div className="font-cinzel text-[10px] uppercase tracking-wider text-[#9A3412] dark:text-[#FDBA74] px-2 py-1 border-b border-[#F4EFE6] dark:border-[#1A2645]">
                        {cat.label}
                      </div>
                      <div className="space-y-0.5 pt-1">
                        {cat.items.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              setActiveTab(item.id);
                              setDropdownOpen(false);
                            }}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                              activeTab === item.id 
                                ? 'bg-[#EA580C] text-white font-medium' 
                                : 'text-[#334155] dark:text-[#CBD5E1] hover:bg-[#FDFBF7] dark:hover:bg-[#142B5B]'
                            }`}
                          >
                            <span className="truncate">{item.name}</span>
                            <span className={`text-[10px] font-mono shrink-0 ml-2 ${activeTab === item.id ? 'text-white' : 'text-[#64748B] dark:text-[#94B2F5]'}`}>
                              {item.badge}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Global Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 rounded-lg border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0C1836] px-2.5 py-1.5 text-xs font-['Poppins'] text-[#475569] dark:text-[#CBD9FC] hover:text-[#081026] dark:hover:text-white hover:bg-[#F9F6F0] dark:hover:bg-[#142B5B] transition-colors whitespace-nowrap shrink-0 shadow-2xs"
            title="Search Academic Suite (Ctrl+K)"
            aria-label="Search Academic Suite"
          >
            <span>🔍</span>
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden 2xl:inline-block font-mono text-[9px] bg-[#F4EFE6] dark:bg-[#081026] px-1.5 py-0.2 rounded border border-[#EAE2D2] dark:border-[#173065] text-[#64748B] dark:text-[#94B2F5]">⌘K</kbd>
          </button>

          {/* Theme Toggle Button */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className="p-1.5 rounded-lg border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0C1836] text-xs text-[#475569] dark:text-[#CBD9FC] hover:text-[#081026] dark:hover:text-white hover:bg-[#F9F6F0] dark:hover:bg-[#142B5B] transition-colors"
              title={isDark ? 'Switch to Light Ecru Theme' : 'Switch to Dark Obsidian Theme'}
              aria-label="Toggle theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          )}

          {/* Download Text Manuscript */}
          <a
            href="/assets/aistudio/IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript_3fd82f8c.txt"
            download="IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript.txt"
            className="hidden sm:inline-flex rounded-lg border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0C1836] px-2.5 py-1.5 text-xs font-['Poppins'] text-[#0C1836] dark:text-[#CBD9FC] transition-colors hover:bg-[#F9F6F0] dark:hover:bg-[#142B5B] whitespace-nowrap shrink-0"
          >
            .txt
          </a>

          {/* LaTeX Export CTA */}
          <button
            onClick={onExportLaTeX}
            className="hidden sm:inline-flex rounded-lg bg-[#0C1836] dark:bg-[#EA580C] px-3 py-1.5 text-xs font-cinzel text-[#FDFBF7] transition-colors hover:bg-[#1A3670] dark:hover:bg-[#C2410C] whitespace-nowrap shrink-0 shadow-xs"
          >
            Export LaTeX
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0C1836] text-[#0C1836] dark:text-[#FDFBF7] text-sm"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end">
          <div className="bg-[#FFFFFF] dark:bg-[#081026] border-t border-[#EAE2D2] dark:border-[#1E293B] rounded-t-3xl max-h-[85vh] overflow-y-auto p-5 space-y-5 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between border-b border-[#EAE2D2] dark:border-[#1E293B] pb-3">
              <div>
                <h3 className="font-['Playfair_Display'] text-lg text-[#081026] dark:text-[#FDFBF7]">
                  Navigation &amp; Research Modules
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94B2F5]">
                  Select from 30 specialized quantum gravity &amp; philosophy modules
                </p>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#64748B] hover:text-[#081026] dark:hover:text-white rounded-lg text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {navCategories.map((cat) => (
                <div key={cat.label} className="space-y-1.5">
                  <div className="font-cinzel text-[10px] uppercase tracking-wider text-[#9A3412] dark:text-[#FDBA74]">
                    {cat.label}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {cat.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between border transition-all ${
                          activeTab === item.id 
                            ? 'bg-[#EA580C] text-white border-[#C2410C] font-medium shadow-xs' 
                            : 'bg-[#FDFBF7] dark:bg-[#0C1836] text-[#334155] dark:text-[#CBD9FC] border-[#EAE2D2] dark:border-[#173065] hover:bg-[#F4EFE6]'
                        }`}
                      >
                        <span className="truncate">{item.name}</span>
                        <span className={`text-[10px] font-mono shrink-0 ml-2 ${activeTab === item.id ? 'text-white' : 'text-[#64748B] dark:text-[#94B2F5]'}`}>
                          {item.badge}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#EAE2D2] dark:border-[#1E293B] flex items-center justify-between gap-3">
              <a
                href="/assets/aistudio/IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript_3fd82f8c.txt"
                download="IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript.txt"
                className="w-full text-center py-2.5 rounded-xl border border-[#EAE2D2] dark:border-[#1E293B] text-xs font-['Poppins'] text-[#0C1836] dark:text-[#CBD9FC]"
              >
                Download .txt Manuscript
              </a>
              <button
                onClick={() => {
                  onExportLaTeX();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-center py-2.5 rounded-xl bg-[#0C1836] dark:bg-[#EA580C] text-white text-xs font-cinzel"
              >
                Export LaTeX
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
