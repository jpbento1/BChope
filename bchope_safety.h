
#pragma once
#include <cmath>
#include <cstdint>

namespace bchope {

// Códigos inteiros de bloqueio (0 = liberado / OK)
enum BloqCod : int {
  BLOQ_OK            = 0,  // Sem bloqueio
  BLOQ_BOIA_BAIXA    = 1,  // Tanque vazio (Boia Nível Baixo ON)
  BLOQ_SENSOR_NAN    = 2,  // Falha de leitura no sensor DS18B20 (NaN)
  BLOQ_TEMP_MAX_SW   = 3,  // Temperatura >= limite máximo SW
  BLOQ_TANQUE_CHEIO  = 4,  // Tanque cheio (Boia Nível Alto ON com retorno p/ Tanque)
  BLOQ_SEM_FLUXO     = 5,  // Bomba sem fluxo (timeout seco SW)
  BLOQ_TIMEOUT_CONT  = 6,  // Tempo contínuo máximo atingido (SW)
  BLOQ_FISICO_HW     = 7,  // Interrompido pela malha de bloqueio físico (sem feedback HW)
  BLOQ_CICLO_ATIVO   = 8,  // Outro procedimento já está em execução
  BLOQ_PARAMS_INV    = 9   // Parâmetros inválidos na validação
};

// Validação de partida para ciclos, utilidades e testes
inline int bloq_inicio(bool params_validos, int ciclo_ativo, bool exigir_params = true) {
  if (exigir_params && !params_validos) return BLOQ_PARAMS_INV;
  if (ciclo_ativo != 0) return BLOQ_CICLO_ATIVO;
  return BLOQ_OK;
}

// Checagem comum de bloqueio físico por ausência de feedback HW após janela win_hw
inline bool falha_feedback_hw(bool rele_on, uint32_t ts_on, bool fb_on, uint32_t now, uint32_t win_hw) {
  return rele_on && ts_on > 0 && (now - ts_on) >= win_hw && !fb_on;
}

// 1. RESISTÊNCIA (partida + supervisão contínua SW e HW)
// nan_count: leituras NaN consecutivas do DS18B20 (só bloqueia ao atingir max_nan)
inline int bloq_resistencia(bool boia_baixa, float temp, float temp_max_sw,
                            int nan_count = 3, int max_nan = 3,
                            bool rele_on = false, uint32_t ts_on = 0, bool fb_on = true,
                            uint32_t now = 0, uint32_t win_hw = 0) {
  if (boia_baixa) return BLOQ_BOIA_BAIXA;
  if (std::isnan(temp) && nan_count >= max_nan) return BLOQ_SENSOR_NAN;
  if (!std::isnan(temp) && temp >= temp_max_sw) return BLOQ_TEMP_MAX_SW;
  if (falha_feedback_hw(rele_on, ts_on, fb_on, now, win_hw)) return BLOQ_FISICO_HW;
  return BLOQ_OK;
}

// 2. BOMBA (supervisão contínua SW e HW)
inline int bloq_bomba(bool rele_on, bool boia_alta, bool v_retorno_tanque, bool v_bomba_tanque,
                      uint32_t ts_on, uint32_t ts_sem_fluxo, bool fb_on,
                      uint32_t now, uint32_t to_seco_ms, uint32_t to_cont_ms, uint32_t win_hw) {
  if (!rele_on) return BLOQ_OK;
  if (boia_alta && v_retorno_tanque && !v_bomba_tanque) return BLOQ_TANQUE_CHEIO;
  if (ts_sem_fluxo > 0 && (now - ts_sem_fluxo) >= to_seco_ms) return BLOQ_SEM_FLUXO;
  if (ts_on > 0 && (now - ts_on) >= to_cont_ms) return BLOQ_TIMEOUT_CONT;
  if (falha_feedback_hw(rele_on, ts_on, fb_on, now, win_hw)) return BLOQ_FISICO_HW;
  return BLOQ_OK;
}

// 3. COMPRESSOR (supervisão contínua SW e HW)
inline int bloq_compressor(bool rele_on, uint32_t ts_on, bool fb_on,
                           uint32_t now, uint32_t to_cont_ms, uint32_t win_hw) {
  if (!rele_on) return BLOQ_OK;
  if (ts_on > 0 && (now - ts_on) >= to_cont_ms) return BLOQ_TIMEOUT_CONT;
  if (falha_feedback_hw(rele_on, ts_on, fb_on, now, win_hw)) return BLOQ_FISICO_HW;
  return BLOQ_OK;
}

// 4. VÁLVULA TORNEIRA (supervisão contínua SW e HW)
inline int bloq_torneira(bool rele_on, bool boia_alta, bool v_retorno_tanque,
                         uint32_t ts_on, bool fb_on, uint32_t now, uint32_t win_hw) {
  if (!rele_on) return BLOQ_OK;
  if (boia_alta && v_retorno_tanque) return BLOQ_TANQUE_CHEIO;
  if (falha_feedback_hw(rele_on, ts_on, fb_on, now, win_hw)) return BLOQ_FISICO_HW;
  return BLOQ_OK;
}

// 5. MISTURADOR (supervisão contínua SW)
inline int bloq_misturador(uint32_t ts_on, uint32_t now, uint32_t to_cont_ms) {
  if (ts_on > 0 && (now - ts_on) >= to_cont_ms) return BLOQ_TIMEOUT_CONT;
  return BLOQ_OK;
}

// Mensagens padronizadas de Alerta e Aborto
inline const char* msg_alerta_inicio(int cod) {
  switch (cod) {
    case BLOQ_PARAMS_INV:  return "Bloqueado: parametros invalidos";
    case BLOQ_CICLO_ATIVO: return "Bloqueado: outro procedimento ativo";
    default:               return "";
  }
}

inline const char* msg_alerta_resistencia(int cod) {
  switch (cod) {
    case BLOQ_BOIA_BAIXA:  return "BLOQUEIO SW: Resistência desligada (Boia Nivel Baixo ON)";
    case BLOQ_SENSOR_NAN:  return "BLOQUEIO SW: Resistência desligada (DS18B20 3x NaN)";
    case BLOQ_TEMP_MAX_SW: return "BLOQUEIO SW: Resistência desligada (Temp >= limite SW)";
    case BLOQ_FISICO_HW:   return "BLOQUEIO FISICO: Resistência interrompida (Boia Baixa ou W1209)";
    default:               return "";
  }
}

inline const char* msg_aborto_resistencia(int cod) {
  switch (cod) {
    case BLOQ_BOIA_BAIXA:  return "ABORTADO: Tanque vazio na Resistência";
    case BLOQ_SENSOR_NAN:  return "ABORTADO: Falha leitura DS18B20 na Resistência";
    case BLOQ_TEMP_MAX_SW: return "ABORTADO: Limite térmico na Resistência";
    case BLOQ_FISICO_HW:   return "ABORTADO: Bloqueio fisico na Resistência";
    default:               return "ABORTADO: Bloqueio na Resistência";
  }
}

inline const char* msg_alerta_bomba(int cod) {
  switch (cod) {
    case BLOQ_TANQUE_CHEIO: return "BLOQUEIO SW: Bomba desligada (Tanque Cheio no modo Balde)";
    case BLOQ_SEM_FLUXO:    return "BLOQUEIO SW: Bomba sem fluxo (antes do DelayBomba)";
    case BLOQ_TIMEOUT_CONT: return "BLOQUEIO SW: Bomba atingiu limite continuo";
    case BLOQ_FISICO_HW:    return "BLOQUEIO FISICO: Bomba interrompida pelo hardware";
    default:                return "";
  }
}

inline const char* msg_aborto_bomba(int cod) {
  switch (cod) {
    case BLOQ_SEM_FLUXO:    return "ABORTADO: Bomba sem fluxo";
    case BLOQ_TIMEOUT_CONT: return "ABORTADO: Timeout continuo da Bomba";
    case BLOQ_FISICO_HW:    return "ABORTADO: Bloqueio fisico na Bomba";
    default:                return "ABORTADO: Bloqueio na Bomba";
  }
}

inline const char* msg_alerta_compressor(int cod) {
  switch (cod) {
    case BLOQ_TIMEOUT_CONT: return "BLOQUEIO SW: Compressor atingiu limite continuo";
    case BLOQ_FISICO_HW:    return "BLOQUEIO FISICO: Compressor interrompido (DelayCompressor)";
    default:                return "";
  }
}

inline const char* msg_aborto_compressor(int cod) {
  switch (cod) {
    case BLOQ_TIMEOUT_CONT: return "ABORTADO: Timeout Compressor";
    case BLOQ_FISICO_HW:    return "ABORTADO: Bloqueio fisico no Compressor";
    default:                return "ABORTADO: Bloqueio no Compressor";
  }
}

inline const char* msg_alerta_torneira(int cod) {
  switch (cod) {
    case BLOQ_TANQUE_CHEIO: return "BLOQUEIO SW: Torneira fechada (Tanque Cheio)";
    case BLOQ_FISICO_HW:    return "BLOQUEIO FISICO: Valvula Torneira bloqueada (Nivel Alto)";
    default:                return "";
  }
}

inline const char* msg_alerta_misturador(int cod) {
  return (cod == BLOQ_TIMEOUT_CONT) ? "BLOQUEIO SW: Misturador atingiu limite continuo" : "";
}

}  // namespace bchope
