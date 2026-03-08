namespace EcoZelador.Api.DTOs;

public record OcorrenciaResponse(
    Guid Id,
    string Titulo,
    string? Descricao,
    double Latitude,
    double Longitude,
    string Risco,
    DateTime DataCriacao,
    bool Resolvido
);