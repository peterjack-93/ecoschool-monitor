import { useEffect, useMemo, useState } from 'react';
import { AdvicePanel } from './components/AdvicePanel';
import { BenchmarkBars } from './components/BenchmarkBars';
import { EvidenceMatrixView } from './components/EvidenceMatrixView';
import { HabitControlPanel } from './components/HabitControlPanel';
import { HistoryView, SavedAssessmentRecord } from './components/HistoryView';
import { NutritionStandardsView } from './components/NutritionStandardsView';
import { RadarChart } from './components/RadarChart';
import { RiskGauge } from './components/RiskGauge';
import { ActiveTab, TopBar } from './components/TopBar';
import { HabitInputs, PRESET_SCENARIOS } from './data/pdfScienceData';
import { evaluateHabits } from './utils/riskEngine';

const STORAGE_KEY = 'ecoschool_monitor_history_v1';

const DEFAULT_INPUTS: HabitInputs = PRESET_SCENARIOS[0].inputs;

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('assessment');
  const [inputs, setInputs] = useState<HabitInputs>(DEFAULT_INPUTS);
  const [activePresetId, setActivePresetId] = useState<string | null>(PRESET_SCENARIOS[0].id);
  const [justSaved, setJustSaved] = useState(false);

  const [history, setHistory] = useState<SavedAssessmentRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const assessment = useMemo(() => evaluateHabits(inputs), [inputs]);

  const handleInputsChange = (updated: HabitInputs) => {
    setInputs(updated);
    setActivePresetId(null);
  };

  const handleSelectPreset = (presetId: string) => {
    const found = PRESET_SCENARIOS.find((p) => p.id === presetId);
    if (found) {
      setInputs(found.inputs);
      setActivePresetId(found.id);
    }
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setActivePresetId(PRESET_SCENARIOS[0].id);
  };

  const handleSaveSnapshot = () => {
    const record: SavedAssessmentRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      savedAt: new Date().toISOString(),
      overallRiskScore: assessment.overallRiskScore,
      riskLevel: assessment.riskLevel,
      riskLabel: assessment.riskLabel,
      inputs: { ...inputs },
    };
    setHistory((prev) => [record, ...prev].slice(0, 30));
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const handleLoadRecord = (savedInputs: HabitInputs) => {
    setInputs(savedInputs);
    setActivePresetId(null);
    setActiveTab('assessment');
  };

  const handleDeleteRecord = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#111C18]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onSaveSnapshot={handleSaveSnapshot}
        justSaved={justSaved}
        historyCount={history.length}
      />

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-8 py-8">
        {activeTab === 'assessment' && (
          <div className="space-y-6">
            {/* Compact Hero Diagnostic Header + Preset Selector */}
            <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#DCE4DF]">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A6D65]">
                  <span>Đánh giá Khoa học Học đường</span>
                  <span aria-hidden="true">·</span>
                  <span>Chuẩn WHO & QĐ 3958/QĐ-BYT (2025)</span>
                  <span aria-hidden="true">·</span>
                  <span>Nghị quyết 394/NQ-CP</span>
                </div>
                <h1
                  className="mt-2 text-2xl sm:text-3xl font-display font-bold text-[#111C18] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Công cụ Tự đánh giá Thói quen & Cảnh báo Rủi ro Học đường Xanh
                </h1>
                <p className="mt-2 text-sm text-[#4A5D55] leading-relaxed">
                  Nhập thông số vận động, giấc ngủ, dinh dưỡng và rác thải nhựa hàng ngày để đo
                  lường mức độ rủi ro và nhận khuyến nghị trích xuất trực tiếp từ báo cáo nghiên cứu.
                </p>
              </div>

              {/* Quick Scenario Presets */}
              <div className="shrink-0">
                <div className="text-xs font-medium text-[#5A6D65] mb-1.5">
                  Kịch bản mô phỏng nhanh
                </div>
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EBF0ED] rounded-lg">
                  {PRESET_SCENARIOS.map((preset) => {
                    const isActive = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset.id)}
                        title={preset.subtitle}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#0F5132] font-semibold shadow-xs'
                            : 'text-[#4A5D55] hover:text-[#111C18]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Two-Zone Diagnostic Console */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Input Console (38%) */}
              <div className="lg:col-span-5 xl:col-span-4">
                <HabitControlPanel
                  inputs={inputs}
                  onChange={handleInputsChange}
                  onReset={handleReset}
                />
              </div>

              {/* Right Visualization & Scientific Advisory Stage (62%) */}
              <div className="lg:col-span-7 xl:col-span-8 space-y-6">
                <RiskGauge assessment={assessment} />

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
                  <RadarChart
                    axes={assessment.radarAxes}
                    riskLevel={assessment.riskLevel}
                  />
                  <BenchmarkBars benchmarks={assessment.benchmarks} />
                </div>

                <AdvicePanel advices={assessment.advices} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'standards' && (
          <NutritionStandardsView
            selectedAgeGroup={inputs.ageGroup}
            selectedGender={inputs.gender}
          />
        )}

        {activeTab === 'evidence' && <EvidenceMatrixView />}

        {activeTab === 'history' && (
          <HistoryView
            records={history}
            onLoadRecord={handleLoadRecord}
            onDeleteRecord={handleDeleteRecord}
            onClearAll={handleClearHistory}
            onGoToAssessment={() => setActiveTab('assessment')}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE4DF] bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5A6D65]">
          <span>
            Nguồn dữ liệu: Báo cáo Tổng quan Tác động của Không gian Xanh Học đường đối với Trẻ em
          </span>
          <span>
            Tham chiếu: QĐ 3958/QĐ-BYT (2025) · CV 7697/SGDĐT-GDMNTH (2026) · NQ 394/NQ-CP
          </span>
        </div>
      </footer>
    </div>
  );
}
