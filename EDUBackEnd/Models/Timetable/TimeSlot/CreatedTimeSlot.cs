namespace EDUBackEnd.Models.Timetable.TimeSlot
{
    public class CreatedTimeSlot
    {
        public int Id { get; set; }
        public DayOfWeek Day { get; set; } // 1 = Monday
            public TimeSpan Start { get; set; }
            public TimeSpan End { get; set; }
            public int SlotIndex { get; set; }
    }
}
