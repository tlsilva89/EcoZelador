using Microsoft.AspNetCore.Mvc;
using EcoZelador.Api.DTOs;
using EcoZelador.Api.Services;

namespace EcoZelador.Api.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("cadastro")]
    public async Task<IResult> Cadastrar([FromBody] CadastroRequest request)
    {
        var sucesso = await authService.CadastrarAsync(request);
        return sucesso ? Results.Ok(new { Message = "Usuário criado com sucesso." }) : Results.BadRequest("Email já cadastrado.");
    }

    [HttpPost("login")]
    public async Task<IResult> Login([FromBody] LoginRequest request)
    {
        var response = await authService.LoginAsync(request);
        return response != null ? Results.Ok(response) : Results.Unauthorized();
    }
}