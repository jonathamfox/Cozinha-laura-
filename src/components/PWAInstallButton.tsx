import React, { useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Hide when already launched as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className="px-4 py-2 rounded-xl bg-[#E85D4A] hover:bg-[#D64937] text-white text-sm font-bold flex items-center gap-2 transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
      >
        <Download className="w-4 h-4" />
        <span>Instalar App</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Como instalar no tablet ou celular"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md rounded-[28px] bg-white border border-[#E7DFD3] p-6 shadow-xl text-left">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] flex items-center justify-center text-[#E85D4A] shrink-0">
                  <Smartphone className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#2D241E]">
                    Instalar no Tablet
                  </h3>
                  <p className="text-xs font-semibold text-[#7A6B5D]">
                    Cozinha da Chefe Laura como aplicativo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Fechar instruções de instalação"
                className="w-9 h-9 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE6D8] border border-[#E7DFD3] flex items-center justify-center text-[#4A3E35] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#4A3E35]">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">1.</span>
                  <span>
                    Abra este jogo diretamente no <strong>Safari</strong> (fora da prévia do AI Studio).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">2.</span>
                  <span className="inline-flex items-center gap-1 flex-wrap">
                    Toque no botão <Share className="w-4 h-4 inline text-[#0284C7]" />{' '}
                    <strong>Compartilhar</strong> na barra do navegador.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">3.</span>
                  <span>
                    Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-[#4A3E35]">
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">1.</span>
                  <span>
                    Se ainda estiver dentro da tela do Google AI Studio, abra o jogo em{' '}
                    <strong>nova guia / tela cheia</strong> no Chrome do tablet.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">2.</span>
                  <span className="inline-flex items-center gap-1 flex-wrap">
                    Toque no menu <MoreVertical className="w-4 h-4 inline text-[#2D241E]" />{' '}
                    (3 pontinhos) no canto superior direito do Chrome.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-bold text-[#E85D4A]">3.</span>
                  <span>
                    Toque em <strong>Instalar aplicativo</strong> (ou{' '}
                    <strong>Adicionar à tela inicial</strong>) e confirme!
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full py-3 rounded-2xl bg-[#2F855A] hover:bg-[#276749] text-white font-display text-lg font-bold cursor-pointer"
            >
              Entendi!
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-[#D97706] px-4 py-2 text-xs font-bold text-white shadow-lg">
      <WifiOff className="w-4 h-4" />
      <span>Modo Offline — Jogo funcionando no aparelho</span>
    </div>
  );
};
