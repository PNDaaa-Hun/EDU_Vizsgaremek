namespace EDUBackEnd.Models.Timetable.Options
{
    public class OptimizationOptions
    {
        public int PopulationSize { get; set; } = 200;
        public int Generations { get; set; } = 500;
        public double MutationRate { get; set; } = 0.08;
        public int MaxSeconds { get; set; } = 10;
    }
}
