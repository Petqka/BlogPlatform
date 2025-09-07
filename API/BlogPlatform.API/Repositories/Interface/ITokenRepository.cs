using Microsoft.AspNetCore.Identity;

namespace BlogPlatform.API.Repositories.Interface
{
    public interface ITokenRepository
    {
        string CreateJwt(IdentityUser user, List<string> roles);
    }
}
