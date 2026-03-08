using NetTopologySuite.Geometries;

namespace EcoZelador.Api.Domain.Entities;

public enum NivelRisco { Baixo, Moderado, Critico }

public class Ocorrencia
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Titulo { get; set; }
    public string? Descricao { get; set; }
    public required Point Localizacao { get; set; }
    public NivelRisco Risco { get; set; } = NivelRisco.Baixo;
    public DateTime DataCriacao { get; set; } = DateTime.UtcNow;
    public bool Resolvido { get; set; } = false;
}