using Microsoft.EntityFrameworkCore;
using NetTopologySuite.Geometries;
using EcoZelador.Api.Domain.Entities;
using EcoZelador.Api.DTOs;
using EcoZelador.Api.Infrastructure.Data;

namespace EcoZelador.Api.Services;

public class OcorrenciaService(EcoContext context) : IOcorrenciaService
{
    public async Task<Guid> RegistrarRelatoAsync(RelatoRequest dto)
    {
        var novaOcorrencia = new Ocorrencia 
        {
            Titulo = dto.Titulo,
            Descricao = dto.Descricao,
            Localizacao = new Point(dto.Longitude, dto.Latitude) { SRID = 4326 },
            Risco = dto.Risco
        };

        context.Ocorrencias.Add(novaOcorrencia);
        await context.SaveChangesAsync();
        return novaOcorrencia.Id;
    }

    public async Task<IEnumerable<OcorrenciaResponse>> ObterOcorrenciasAsync()
    {
        var ocorrencias = await context.Ocorrencias
            .AsNoTracking()
            .OrderByDescending(o => o.DataCriacao)
            .ToListAsync();

        return ocorrencias.Select(o => new OcorrenciaResponse(
            o.Id, o.Titulo, o.Descricao, o.Localizacao.Y, o.Localizacao.X, 
            o.Risco.ToString(), o.DataCriacao, o.Resolvido));
    }

    public async Task<bool> ResolverOcorrenciaAsync(Guid id)
    {
        var ocorrencia = await context.Ocorrencias.FindAsync(id);
        if (ocorrencia == null) return false;

        ocorrencia.Resolvido = true;
        await context.SaveChangesAsync();
        return true;
    }
}