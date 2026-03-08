namespace EcoZelador.Api.Domain.Entities;

public class Usuario
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public required string Nome { get; set; }
    public required string Email { get; set; }
    public required string SenhaHash { get; set; }
    public string Papel { get; set; } = "Cidadao";
    public DateTime DataCriacao { get; set; } = DateTime.UtcNow;
}