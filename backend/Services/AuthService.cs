using Microsoft.EntityFrameworkCore;
using Isopoh.Cryptography.Argon2;
using EcoZelador.Api.Domain.Entities;
using EcoZelador.Api.DTOs;
using EcoZelador.Api.Infrastructure.Data;

namespace EcoZelador.Api.Services;

public interface IAuthService
{
    Task<AuthResponse?> LoginAsync(LoginRequest request);
    Task<bool> CadastrarAsync(CadastroRequest request);
}

public class AuthService(EcoContext context, ITokenService tokenService) : IAuthService
{
    public async Task<bool> CadastrarAsync(CadastroRequest request)
    {
        var emailLimpo = request.Email.Trim().ToLower();

        if (await context.Usuarios.AnyAsync(u => u.Email.ToLower() == emailLimpo))
            return false;

        var usuario = new Usuario
        {
            Nome = request.Nome.Trim(),
            Email = emailLimpo,
            SenhaHash = Argon2.Hash(request.Senha),
            Papel = request.IsGestor ? "Gestor" : "Cidadao"
        };

        context.Usuarios.Add(usuario);
        await context.SaveChangesAsync();
        return true;
    }

    public async Task<AuthResponse?> LoginAsync(LoginRequest request)
    {
        var emailLimpo = request.Email.Trim().ToLower();
        var usuario = await context.Usuarios.AsNoTracking().FirstOrDefaultAsync(u => u.Email.ToLower() == emailLimpo);
        
        if (usuario == null) 
            return null;

        try 
        {
            if (!Argon2.Verify(usuario.SenhaHash, request.Senha))
                return null;
        }
        catch 
        {
            return null;
        }

        var token = tokenService.GerarToken(usuario);
        return new AuthResponse(token, usuario.Nome, usuario.Email, usuario.Papel);
    }
}