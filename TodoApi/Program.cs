using Microsoft.EntityFrameworkCore;
using TodoApi; // הוספנו את זה כדי שהוא יכיר את הקבצים האחרים שלך

var builder = WebApplication.CreateBuilder(args);

// הוספת שירותים (Services)
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// הגדרת החיבור ל-MySQL
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// בדיקה שהחיבור קיים למניעת קריסה אם חסר
if (string.IsNullOrEmpty(connectionString))
{
    // במקרה של תקלה, נשתמש במחרוזת זמנית או נזרוק שגיאה ברורה
    Console.WriteLine("Warning: Connection string 'DefaultConnection' is missing.");
}
else 
{
    builder.Services.AddDbContext<ToDoDbContext>(options =>
        options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));
}

var app = builder.Build();

// הפעלת Swagger תמיד (גם ב-Production ב-Render)
app.UseSwagger();
app.UseSwaggerUI();

app.UseAuthorization();

app.MapControllers();

app.Run();