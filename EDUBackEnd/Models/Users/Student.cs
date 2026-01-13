using EDUBackEnd.Enums;
using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EDUBackEnd.Models.Users
{
    public class Student
    {
        [Key, MaxLength(6)]
        public string Id { get; set; }
        public required string FirstName { get; set; }
        public string? MiddleName { get; set; }
        public required string LastName { get; set; }
        [ForeignKey("School")]
        public required int SchoolId { get; set; }

        public required Role Role { get; set; }


    }
}
