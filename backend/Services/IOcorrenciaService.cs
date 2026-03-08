using EcoZelador.Api.DTOs;

namespace EcoZelador.Api.Services;

public interface IOcorrenciaService
{
    Task<Guid> RegistrarRelatoAsync(RelatoRequest dto);
    Task<IEnumerable<OcorrenciaResponse>> ObterOcorrenciasAsync();
    Task<bool> ResolverOcorrenciaAsync(Guid id);
}