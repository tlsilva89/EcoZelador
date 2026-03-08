using System.Text.Json.Serialization;

namespace EcoZelador.Api.DTOs;

public record CadastroRequest(
    string Nome, 
    string Email, 
    string Senha, 
    [property: JsonPropertyName("isGestor")] bool IsGestor
);

public record LoginRequest(string Email, string Senha);

public record AuthResponse(string Token, string Nome, string Email, string Papel);