using EDUBackEnd.Models.Timetable.Lesson;

namespace EDUBackEnd.Models.Timetable.Scheduler
{
    public class SchedulerResult
    {
        public List<Assingment>? Assingments { get; set; }
        public int? Score { get; set; }
        public string? Summary { get; set; }

        public SchedulerResult(List<Assingment>? assingments, int? score, string? summary)
        {
            Assingments = assingments;
            Score = score;
            Summary = summary;
        }
    }
}
