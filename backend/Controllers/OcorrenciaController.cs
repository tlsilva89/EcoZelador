using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using EcoZelador.Api.DTOs;
using EcoZelador.Api.Services;

namespace EcoZelador.Api.Controllers;

[ApiController]
[Route("api/v1/[controller]")]
[Authorize] 
public class OcorrenciaController(IOcorrenciaService service) : ControllerBase 
{
    [HttpPost]
    public async Task<IResult> Post([FromBody] RelatoRequest request) 
    {
        var id = await service.RegistrarRelatoAsync(request);
        return Results.Created($"/api/v1/ocorrencia/{id}", new { Success = true, Id = id });
    }

    [HttpGet]
    [AllowAnonymous] 
    public async Task<IResult> Get()
    {
        var result = await service.ObterOcorrenciasAsync();
        return Results.Ok(result);
    }

    [HttpPatch("{id}/resolver")]
    public async Task<IResult> Resolver(Guid id)
    {
        var sucesso = await service.ResolverOcorrenciaAsync(id);
        return sucesso ? Results.NoContent() : Results.NotFound();
    }
}