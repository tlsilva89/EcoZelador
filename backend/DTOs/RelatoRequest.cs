using EcoZelador.Api.Domain.Entities;

namespace EcoZelador.Api.DTOs;

public record RelatoRequest(
    string Titulo, 
    string? Descricao, 
    double Latitude, 
    double Longitude, 
    NivelRisco Risco
);